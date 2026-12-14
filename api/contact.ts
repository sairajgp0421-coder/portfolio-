import type { IncomingMessage, ServerResponse } from 'node:http';

export interface ContactFieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

export interface ContactApiResult {
  status: number;
  headers?: Record<string, string>;
  body: {
    ok: boolean;
    message?: string;
    error?: string;
    fieldErrors?: ContactFieldErrors;
  };
}

export interface ProcessContactOptions {
  method?: string;
  rawBody: unknown;
  clientIp?: string;
  env: Record<string, string | undefined>;
  fetchImpl?: typeof fetch;
  rateLimiter?: Map<string, number[]>;
  nowMs?: number;
}

const NAME_MIN_LENGTH = 2;
const NAME_MAX_LENGTH = 120;
const EMAIL_MAX_LENGTH = 254;
const MESSAGE_MIN_LENGTH = 10;
const MESSAGE_MAX_LENGTH = 2000;
const MAX_BODY_BYTES = 16 * 1024;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const TELEGRAM_TIMEOUT_MS = 10_000;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const defaultRateLimiter = new Map<string, number[]>();

function escapeTelegramHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function sanitizeSingleLine(value: string): string {
  return value.replace(/[\r\n\t]+/g, ' ').trim();
}

function sanitizeMessage(value: string): string {
  return value.replace(/\r\n/g, '\n').trim();
}

export function formatTelegramContactMessage(input: {
  name: string;
  email: string;
  message: string;
}): string {
  const safeName = escapeTelegramHtml(input.name);
  const safeEmail = escapeTelegramHtml(input.email);
  const safeMessage = escapeTelegramHtml(input.message);

  return [
    '<b>NEW PORTFOLIO CONTACT</b>',
    '',
    `<b>Name:</b> ${safeName}`,
    '',
    `<b>Email:</b> ${safeEmail}`,
    '',
    '<b>Message:</b>',
    safeMessage,
    '',
    '<b>Source:</b> Sairaj Prajapati Portfolio',
  ].join('\n');
}

function checkRateLimit(
  store: Map<string, number[]>,
  clientIp: string,
  nowMs: number
): { allowed: boolean; retryAfterSeconds?: number } {
  const cutoff = nowMs - RATE_LIMIT_WINDOW_MS;

  // Prune stale IP buckets to keep memory bounded across warm instances
  if (store.size > 500) {
    for (const [key, timestamps] of store.entries()) {
      const recent = timestamps.filter((ts) => ts > cutoff);
      if (recent.length === 0) {
        store.delete(key);
      } else {
        store.set(key, recent);
      }
    }
  }

  const existing = (store.get(clientIp) ?? []).filter((ts) => ts > cutoff);
  if (existing.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = existing[0] ?? nowMs;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - nowMs) / 1000)
    );
    store.set(clientIp, existing);
    return { allowed: false, retryAfterSeconds };
  }

  existing.push(nowMs);
  store.set(clientIp, existing);
  return { allowed: true };
}

function parseBody(rawBody: unknown): Record<string, unknown> | null {
  if (rawBody === null || rawBody === undefined) {
    return null;
  }

  if (typeof rawBody === 'string') {
    if (Buffer.byteLength(rawBody, 'utf8') > MAX_BODY_BYTES) {
      return null;
    }
    try {
      const parsed: unknown = JSON.parse(rawBody);
      return typeof parsed === 'object' && parsed !== null && !Array.isArray(parsed)
        ? (parsed as Record<string, unknown>)
        : null;
    } catch {
      return null;
    }
  }

  if (typeof rawBody === 'object' && !Array.isArray(rawBody)) {
    return rawBody as Record<string, unknown>;
  }

  return null;
}

/**
 * Core server-side handler for portfolio contact submissions.
 * Validates inputs, enforces honeypot and rate limiting, and delivers
 * formatted notifications through the Telegram Bot API without exposing secrets.
 */
export async function processContactSubmission({
  method,
  rawBody,
  clientIp = 'unknown',
  env,
  fetchImpl = fetch,
  rateLimiter = defaultRateLimiter,
  nowMs = Date.now(),
}: ProcessContactOptions): Promise<ContactApiResult> {
  if (method !== 'POST') {
    return {
      status: 405,
      headers: { Allow: 'POST' },
      body: {
        ok: false,
        error: 'Method not allowed.',
      },
    };
  }

  const payload = parseBody(rawBody);
  if (!payload) {
    return {
      status: 400,
      body: {
        ok: false,
        error: 'Invalid request payload.',
      },
    };
  }

  const honeypotValue =
    typeof payload._gotcha === 'string'
      ? payload._gotcha.trim()
      : typeof payload.website === 'string'
        ? payload.website.trim()
        : '';

  if (honeypotValue.length > 0) {
    return {
      status: 400,
      body: {
        ok: false,
        error: 'Submission could not be verified.',
      },
    };
  }

  const rateStatus = checkRateLimit(rateLimiter, clientIp, nowMs);
  if (!rateStatus.allowed) {
    return {
      status: 429,
      headers: {
        'Retry-After': String(rateStatus.retryAfterSeconds ?? 60),
      },
      body: {
        ok: false,
        error:
          'Too many messages sent recently. Please wait a few minutes before trying again.',
      },
    };
  }

  const rawName = typeof payload.name === 'string' ? payload.name : '';
  const rawEmail = typeof payload.email === 'string' ? payload.email : '';
  const rawMessage = typeof payload.message === 'string' ? payload.message : '';

  const name = sanitizeSingleLine(rawName);
  const email = sanitizeSingleLine(rawEmail);
  const message = sanitizeMessage(rawMessage);

  const fieldErrors: ContactFieldErrors = {};

  if (!name) {
    fieldErrors.name = 'Please enter your name.';
  } else if (name.length < NAME_MIN_LENGTH) {
    fieldErrors.name = `Name must be at least ${NAME_MIN_LENGTH} characters.`;
  } else if (name.length > NAME_MAX_LENGTH) {
    fieldErrors.name = `Name must be ${NAME_MAX_LENGTH} characters or fewer.`;
  }

  if (!email) {
    fieldErrors.email = 'Please enter your email address.';
  } else if (email.length > EMAIL_MAX_LENGTH || !EMAIL_PATTERN.test(email)) {
    fieldErrors.email = 'Please enter a valid email address.';
  }

  if (!message) {
    fieldErrors.message = 'Please enter your message.';
  } else if (message.length < MESSAGE_MIN_LENGTH) {
    fieldErrors.message = `Message must be at least ${MESSAGE_MIN_LENGTH} characters.`;
  } else if (message.length > MESSAGE_MAX_LENGTH) {
    fieldErrors.message = `Message must be ${MESSAGE_MAX_LENGTH} characters or fewer.`;
  }

  if (fieldErrors.name || fieldErrors.email || fieldErrors.message) {
    return {
      status: 400,
      body: {
        ok: false,
        error: 'Please check the highlighted fields and try again.',
        fieldErrors,
      },
    };
  }

  const botToken = (env.TELEGRAM_BOT_TOKEN ?? '').trim();
  const chatId = (env.TELEGRAM_CHAT_ID ?? '').trim();

  if (!botToken || !chatId) {
    return {
      status: 503,
      body: {
        ok: false,
        error:
          'Contact delivery is temporarily unavailable. Please try again later.',
      },
    };
  }

  const text = formatTelegramContactMessage({ name, email, message });
  const telegramApiUrl = `https://api.telegram.org/bot${botToken}/sendMessage`;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), TELEGRAM_TIMEOUT_MS);

  try {
    const response = await fetchImpl(telegramApiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: 'HTML',
        link_preview_options: { is_disabled: true },
      }),
      signal: controller.signal,
    });

    let telegramJson: { ok?: boolean } | null = null;
    try {
      telegramJson = (await response.json()) as { ok?: boolean };
    } catch {
      telegramJson = null;
    }

    if (!response.ok || telegramJson?.ok !== true) {
      return {
        status: 502,
        body: {
          ok: false,
          error:
            'Unable to deliver your message right now. Please try again later.',
        },
      };
    }

    return {
      status: 200,
      body: {
        ok: true,
        message: 'Message delivered successfully.',
      },
    };
  } catch {
    return {
      status: 502,
      body: {
        ok: false,
        error:
          'Unable to deliver your message right now. Please try again later.',
      },
    };
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function readIncomingRequestBody(
  req: IncomingMessage
): Promise<string> {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks: Buffer[] = [];

    req.on('data', (chunk: Buffer | string) => {
      const buf = typeof chunk === 'string' ? Buffer.from(chunk, 'utf8') : chunk;
      size += buf.length;
      if (size > MAX_BODY_BYTES) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        req.destroy();
        return;
      }
      chunks.push(buf);
    });

    req.on('end', () => {
      resolve(Buffer.concat(chunks).toString('utf8'));
    });

    req.on('error', (error) => {
      reject(error);
    });
  });
}

export function extractClientIp(req: IncomingMessage): string {
  const forwardedFor = req.headers['x-forwarded-for'];
  if (typeof forwardedFor === 'string' && forwardedFor.trim().length > 0) {
    return forwardedFor.split(',')[0]?.trim() || 'unknown';
  }
  if (Array.isArray(forwardedFor) && forwardedFor[0]) {
    return forwardedFor[0].split(',')[0]?.trim() || 'unknown';
  }
  return req.socket?.remoteAddress || 'unknown';
}

interface VercelLikeRequest extends IncomingMessage {
  body?: unknown;
}

interface VercelLikeResponse extends ServerResponse {
  status?: (statusCode: number) => { json: (body: unknown) => void };
}

function sendJsonResponse(
  res: VercelLikeResponse,
  statusCode: number,
  body: unknown
): void {
  if (typeof res.status === 'function') {
    res.status(statusCode).json(body);
    return;
  }

  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(body));
}

/**
 * Vercel Serverless Function entrypoint for POST /api/contact.
 */
export default async function handler(
  req: VercelLikeRequest,
  res: VercelLikeResponse
): Promise<void> {
  let rawBody: unknown = req.body;

  if (rawBody === undefined && req.method === 'POST') {
    try {
      rawBody = await readIncomingRequestBody(req);
    } catch {
      sendJsonResponse(res, 400, {
        ok: false,
        error: 'Request payload is invalid or too large.',
      });
      return;
    }
  }

  const result = await processContactSubmission({
    method: req.method,
    rawBody,
    clientIp: extractClientIp(req),
    env: process.env,
  });

  if (result.headers) {
    for (const [headerName, headerValue] of Object.entries(result.headers)) {
      res.setHeader(headerName, headerValue);
    }
  }

  res.setHeader('Cache-Control', 'no-store');
  sendJsonResponse(res, result.status, result.body);
}
