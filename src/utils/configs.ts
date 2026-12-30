import { z } from 'zod';

const configSchema = z.object({
  primaryLanguageApiUrl: z.string().min(1).default('/api/en'),
  secondaryLanguageApiUrl: z.string().min(1).default('/api/de'),
});

export const configs = configSchema.parse({
  primaryLanguageApiUrl:
    import.meta.env.VITE_CONFIG_API_URL_PRIMARY_LOCALE || undefined,
  secondaryLanguageApiUrl:
    import.meta.env.VITE_CONFIG_API_URL_SECONDARY_LOCALE || undefined,
});
