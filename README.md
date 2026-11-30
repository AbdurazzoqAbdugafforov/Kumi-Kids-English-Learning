# KUMI KIDS — Gamified English Learning Platform

Modern Next.js 14 (App Router) + TypeScript + Tailwind CSS + MongoDB web application for kids English learning.

## Project Structure

```text
src/
├── app/          # Next.js App Router (pages & /api/* routes)
├── backend/      # Server-only code (auth, config, db, http, models, scripts, stripe)
├── frontend/     # Client-only code (components, config, features)
├── shared/       # Shared constants, curriculum, utils, Zod schemas
└── middleware.ts # Edge JWT auth & admin route guard
```

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.local.example` to `.env` and fill in your real values (`MONGODB_URI`, `JWT_SECRET`, `NEXT_PUBLIC_APP_URL`).
3. Run development server:
   ```bash
   npm run dev
   ```
4. Check live health status at `http://localhost:3000/api/health`.

## Production Deployment (Vercel)

1. Import this repository in Vercel.
2. Add Environment Variables in **Project Settings → Environment Variables** (for Production & Preview):
   - `MONGODB_URI` (MongoDB Atlas connection string — ensure `0.0.0.0/0` is allowed in Atlas **Network Access**)
   - `JWT_SECRET` (minimum 32 random characters)
   - `JWT_EXPIRES_IN=7d`
   - `NEXT_PUBLIC_APP_URL` (your production URL, e.g. `https://your-domain.vercel.app`)
   - Optional: Google OAuth (`GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`), Stripe (`STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_PRO_PRICE_ID`, `STRIPE_PREMIUM_PRICE_ID`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`), `NEXT_PUBLIC_SUPPORT_TELEGRAM`, `NEXT_PUBLIC_ALLOWED_EMAIL_DOMAIN`.
3. Deploy and verify `GET /api/health` returns `{"status":"ok","db":"connected"}`.

## Scripts

- `npm run dev` — Start development server
- `npm run lint` — Run ESLint
- `npm run build` — Production build
- `npm run start` — Start production server
- `npm run seed` — Seed initial admin & starter tests
- `npm run seed:games` — Seed game items into MongoDB
