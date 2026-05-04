# Prism (Next.js)

Unified production app: SEO marketing pages, authenticated workspace access, and Gemini-backed chat. API keys stay server-only via Route Handlers (`src/app/api/chat`).

## Setup

1. `cd prism-next`
2. `npm install`
3. Copy `.env.local.example` to `.env.local` and set:
   - `NEXT_PUBLIC_SITE_URL` - production URL (no trailing slash), e.g. `https://prism.example`
   - `GEMINI_API_KEY` - Google AI key (never expose with `NEXT_PUBLIC_`)
   - `GEMINI_MODEL` - optional model override, defaults to `gemini-2.5-flash`
   - `AUTH_SECRET` - at least 32 random characters for signed session cookies
4. `npm run dev`

## Auth notes

- Registration and login use local JSON persistence at `.data/users.json`.
- Passwords are salted and hashed server-side before storage.
- `/chat` and `/api/chat` require an authenticated session cookie.

## Scripts

- `npm run dev` - Next.js dev server (includes `/api/*` routes)
- `npm run build` - production build
- `npm run start` - run production server
- `npm run lint` - ESLint

## Legacy Vite app

The previous Vite + Express stack lives in `../prism-app`. Prefer this Next.js project going forward.
