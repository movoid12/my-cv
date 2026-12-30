# Minimalist CV

A minimalist CV web app built with React, TypeScript, Vite, Mantine, and Zod.

## Architecture

This repository contains only the frontend. The CV API lives in a separate repository named `my-cv-api`, a small Hono backend that serves:

- `GET /api/en` — English CV data
- `GET /api/de` — German CV data

The web app reads `VITE_CONFIG_API_URL_PRIMARY_LOCALE` and `VITE_CONFIG_API_URL_SECONDARY_LOCALE`. When those variables are not set, it requests `/api/en` and `/api/de` from its own origin, and the Vite dev server proxies `/api` to the API at `http://localhost:3001`.

The Zod CV schema is intentionally duplicated in both repositories. Keep `src/schemas/resume.ts` in this repository in sync with `src/schema.ts` in `my-cv-api`. The frontend validates API responses with it at runtime and derives its TypeScript types from it.

## Getting Started

### Prerequisites

- Node.js 20 or newer
- pnpm (`packageManager` is pinned in `package.json`)
- Biome extension for your IDE (optional, but recommended)

### 1. Start the API

Clone the separate `my-cv-api` repository next to this one, then install and run it:

```bash
cd my-cv-api
pnpm install
pnpm dev
```

The API listens on `http://localhost:3001` by default.

### 2. Start the web app

```bash
cd my-cv
pnpm install
pnpm dev
```

Open `http://localhost:5173`. No `.env` file is needed for local development because the defaults and Vite proxy work out of the box.

### Environment variables

| Variable | Default | Description |
| --- | --- | --- |
| `VITE_CONFIG_API_URL_PRIMARY_LOCALE` | `/api/en` | URL for the default (English) CV endpoint |
| `VITE_CONFIG_API_URL_SECONDARY_LOCALE` | `/api/de` | URL for the secondary (German) CV endpoint |
| `PROJECT_ID` | — | Lokalise project ID (translations only) |
| `API_TOKEN` | — | Lokalise API token (translations only) |

Copy `.env.example` to `.env` if you need to override the endpoints, for example in production when the API is deployed separately.

## Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the Vite dev server on port 5173 |
| `pnpm build` | Type-check and build for production |
| `pnpm check` | Run the TypeScript type checker |
| `pnpm lint` | Run Biome checks |
| `pnpm lint:fix` | Apply safe Biome fixes |
| `pnpm format` | Format with Biome |
| `pnpm preview` | Preview the production build |

## Customizing your CV

1. Edit `src/data/en.json` and `src/data/de.json` in the `my-cv-api` repository.
2. Keep both files valid against the schema in `src/schema.ts`; the API validates them at startup and refuses to start if they are invalid.
3. The web app types and client-side validation live in `src/schemas/resume.ts` here. Update both copies if the schema changes.

The original example payload is kept in [docs/portfolio-example.json](docs/portfolio-example.json).

## Multiple language support (Lokalise)

1. Create a Lokalise account and generate a read/write API token from the "API tokens" section of your profile.
2. Create a project with English as the base language.
3. Open the project settings via "More" and copy the project ID.
4. Add `PROJECT_ID` and `API_TOKEN` to `.env`.

Download and upload translations stored in `src/messages/*.json` with:

```bash
pnpm lokalise:upload
pnpm lokalise:download
```

To extract and compile UI messages locally:

```bash
pnpm intl
```

## Deployment

The web app is a static Vite build and can be deployed to Vercel (or any static host).

1. Deploy the separate `my-cv-api` repository to Vercel. Its default export in `src/index.ts` is detected automatically as a Hono app, with no build settings required.
2. Deploy this repository to Vercel with root directory at the repo root; the build command is `pnpm build` and the output directory is `dist`.
3. Set `VITE_CONFIG_API_URL_PRIMARY_LOCALE` and `VITE_CONFIG_API_URL_SECONDARY_LOCALE` on the web deployment to the deployed API URLs, for example `https://<api-project>.vercel.app/api/en` and `https://<api-project>.vercel.app/api/de`.

Alternatively, put both projects behind one domain and rewrite `/api/*` to the API deployment so the default relative URLs can be used.

<hr>

### Thank you for using my CV template! Feel free to customize it further to suit your needs

```yml
If you like my cv template,

please support me with a star ⭐️ on my GitHub repo
```
