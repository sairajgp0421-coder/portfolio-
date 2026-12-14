export interface CollaborationFormValues {
  name: string;
  email: string;
  message: string;
}

export interface CollaborationFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export interface SubmitCollaborationResult {
  ok: boolean;
  errorMessage?: string;
  fieldErrors?: CollaborationFormErrors;
}

export const NAME_MIN_LENGTH = 2;
export const NAME_MAX_LENGTH = 120;
export const EMAIL_MAX_LENGTH = 254;
export const MESSAGE_MIN_LENGTH = 10;
export const MESSAGE_MAX_LENGTH = 2000;
export const CONTACT_API_ENDPOINT = '/api/contact';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Validates collaboration form inputs for required values, email syntax, and message length.
 */
export function validateCollaborationForm(
  values: CollaborationFormValues
): CollaborationFormErrors {
  const errors: CollaborationFormErrors = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedMessage = values.message.trim();

  if (!trimmedName) {
    errors.name = 'Please enter your name.';
  } else if (trimmedName.length < NAME_MIN_LENGTH) {
    errors.name = `Name must be at least ${NAME_MIN_LENGTH} characters.`;
  } else if (trimmedName.length > NAME_MAX_LENGTH) {
    errors.name = `Name must be ${NAME_MAX_LENGTH} characters or fewer.`;
  }

  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (
    trimmedEmail.length > EMAIL_MAX_LENGTH ||
    !EMAIL_PATTERN.test(trimmedEmail)
  ) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!trimmedMessage) {
    errors.message = 'Please enter your message.';
  } else if (trimmedMessage.length < MESSAGE_MIN_LENGTH) {
    errors.message = `Message must be at least ${MESSAGE_MIN_LENGTH} characters.`;
  } else if (trimmedMessage.length > MESSAGE_MAX_LENGTH) {
    errors.message = `Message must be ${MESSAGE_MAX_LENGTH} characters or fewer.`;
  }

  return errors;
}

export function hasFormErrors(errors: CollaborationFormErrors): boolean {
  return Boolean(errors.name || errors.email || errors.message);
}

interface ContactApiResponseBody {
  ok?: boolean;
  message?: string;
  error?: string;
  fieldErrors?: CollaborationFormErrors;
}

export interface SubmitCollaborationOptions {
  values: CollaborationFormValues;
  endpoint?: string;
  fetchImpl?: typeof fetch;
}

/**
 * Submits visitor contact details to the secure backend endpoint (/api/contact).
 * Returns explicit success/error state so the form only clears and reports
 * success after confirmed Telegram delivery.
 */
export async function submitCollaborationForm({
  values,
  endpoint = CONTACT_API_ENDPOINT,
  fetchImpl = fetch,
}: SubmitCollaborationOptions): Promise<SubmitCollaborationResult> {
  try {
    const response = await fetchImpl(endpoint, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: values.name.trim(),
        email: values.email.trim(),
        message: values.message.trim(),
      }),
    });

    let body: ContactApiResponseBody | null = null;
    try {
      body = (await response.json()) as ContactApiResponseBody;
    } catch {
      body = null;
    }

    if (!response.ok || body?.ok !== true) {
      const fieldErrors = body?.fieldErrors;
      return {
        ok: false,
        errorMessage:
          body?.error ||
          `Unable to send your message right now (status ${response.status}). Please try again in a moment.`,
        fieldErrors:
          fieldErrors && hasFormErrors(fieldErrors) ? fieldErrors : undefined,
      };
    }

    return { ok: true };
  } catch {
    return {
      ok: false,
      errorMessage:
        'Network error while sending your message. Please check your connection and try again.',
    };
  }
}
