# aki-warmup-app

A simple to-do list app with user accounts.

**Live:** <your-vercel-url>
**Test account:** judge@aki-warmup.dev / Warmup#2026

## Features
- Sign up, log in, log out; session persists across refreshes (7 days)
- Create, rename, delete (with confirmation) lists
- Add, edit, tick/untick and delete items; open count per list
- Data stored on the server; each user sees only their own data
- Responsive (phone and desktop)

## Stack
Next.js 16 (App Router), TypeScript, Tailwind 4, Drizzle ORM, Neon Postgres,
bcryptjs (password hashing), jose (JWT in an httpOnly cookie), zod (validation).
Hosted on Vercel + Neon.

## Run locally
1. `git clone <repo> && cd aki-warmup-app && npm install`
2. Copy `.env.example` to `.env.local` and fill in `DATABASE_URL` (Neon) and `JWT_SECRET`
3. `npx drizzle-kit migrate`
4. `npm run seed` (optional, creates a demo account)
5. `npm run dev` → http://localhost:3000

## Security notes
- Passwords hashed with bcrypt (cost 12); secrets only in env vars
- Every query is scoped to the logged-in user's ID, so editing URLs or requests can't reach other users' data

## Known issues
- No password reset or rate limiting on login attempts