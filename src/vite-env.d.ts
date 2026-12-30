/// <reference types="vite/client" />

interface ImportMetaEnv {
  // Optional; defaults to /api/en (proxied to the Hono API in development)
  readonly VITE_CONFIG_API_URL_PRIMARY_LOCALE?: string;
  // Optional; defaults to /api/de (proxied to the Hono API in development)
  readonly VITE_CONFIG_API_URL_SECONDARY_LOCALE?: string;
}
