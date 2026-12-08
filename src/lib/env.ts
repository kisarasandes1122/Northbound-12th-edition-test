import { z } from 'zod';

const EnvSchema = z.object({
  VITE_SITE_URL: z.string().url().catch('https://northbound-summit.com'),
  VITE_SENTRY_DSN: z.string().optional().default(''),
  VITE_ENABLE_ANALYTICS: z.enum(['true', 'false']).optional().default('false'),
});

export type ClientEnv = z.infer<typeof EnvSchema>;

export const CLIENT_ENV: ClientEnv = EnvSchema.parse({
  VITE_SITE_URL: import.meta.env.VITE_SITE_URL,
  VITE_SENTRY_DSN: import.meta.env.VITE_SENTRY_DSN,
  VITE_ENABLE_ANALYTICS: import.meta.env.VITE_ENABLE_ANALYTICS,
});
