# Trader Edge — Frontend (Vercel)

Standalone Vite + React frontend for Trader Edge. No monorepo or workspace dependencies — deploy directly to Vercel.

## Getting started

```bash
npm install   # or pnpm install / yarn
npm run dev
```

## Environment variables

Copy `.env.example` to `.env.local` and fill in your values:

```
VITE_API_BASE_URL=https://your-api-server.com
```

Leave `VITE_API_BASE_URL` empty (or remove it) to call `/api/*` on the same origin — useful when your API and frontend are on the same host.

## Deploy to Vercel

1. Push this folder (or its contents) to a GitHub repo.
2. Import into Vercel — it auto-detects Vite.
3. Add `VITE_API_BASE_URL` in Vercel → Project → Settings → Environment Variables.
4. The `vercel.json` already handles SPA fallback routing.

## Project structure

```
src/
  lib/api-client/       # Inlined API client (generated + custom fetch)
  pages/                # Route-level pages (home, top5, news, chart, decision, …)
  components/           # UI components (shadcn/ui + layout)
  hooks/                # use-toast, use-mobile
  assets/               # Static images (fear-greed.png, …)
```

## API

The frontend calls these endpoints (all prefixed with `VITE_API_BASE_URL`):

| Endpoint | Usage |
|---|---|
| `GET /api/signals` | Top 5 trading signals |
| `GET /api/signals/:id` | Single signal |
| `GET /api/signals/:id/decision` | AI trade decision |
| `GET /api/watchlist` | Full watchlist |
| `GET /api/market/summary` | Risk bias & market mood |
| `GET /api/news/feed` | Fear/Greed + headlines + macro |
| `POST /api/session/start` | Start scan session |
| `GET /api/session/current` | Active session |
| `POST /api/session/upload-scan` | Upload scan file |
| `POST /api/session/generate-top5` | Run merge & rank |
