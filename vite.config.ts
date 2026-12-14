import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, URL } from 'node:url';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import {
  extractClientIp,
  processContactSubmission,
  readIncomingRequestBody,
} from './api/contact.ts';

function localContactApiPlugin(serverEnv: Record<string, string>): Plugin {
  return {
    name: 'local-contact-api',
    configureServer(server) {
      server.middlewares.use('/api/contact', async (req, res, next) => {
        if (!req.url || (req.url !== '/' && !req.url.startsWith('/?'))) {
          next();
          return;
        }

        let rawBody: unknown = undefined;
        if (req.method === 'POST') {
          try {
            rawBody = await readIncomingRequestBody(req);
          } catch {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json');
            res.end(
              JSON.stringify({
                ok: false,
                error: 'Request payload is invalid or too large.',
              })
            );
            return;
          }
        }

        const result = await processContactSubmission({
          method: req.method,
          rawBody,
          clientIp: extractClientIp(req),
          env: {
            ...process.env,
            ...serverEnv,
          },
        });

        if (result.headers) {
          for (const [key, value] of Object.entries(result.headers)) {
            res.setHeader(key, value);
          }
        }
        res.statusCode = result.status;
        res.setHeader('Content-Type', 'application/json');
        res.setHeader('Cache-Control', 'no-store');
        res.end(JSON.stringify(result.body));
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const serverEnv = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [react(), tailwindcss(), localContactApiPlugin(serverEnv)],
    cacheDir: path.join(os.tmpdir(), 'prajapati-sairaj-portfolio-vite'),
    server: {
      host: true,
      port: 5173,
      watch: {
        awaitWriteFinish: {
          stabilityThreshold: 100,
          pollInterval: 50,
        },
      },
    },
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
  };
});
