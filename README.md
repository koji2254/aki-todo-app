# aki-warmup-app

A simple, fast to-do list web app with user accounts. Built for the Warm Up Exercise (To-Do List Web App).

**Live app:** https://aki-todo-app.vercel.app
**Repository:** https://github.com/koji2254/aki-todo-app

## Test account (for judges)

| | |
|---|---|
| Email | `judge@test.com` |
| Password | `judge1234` |

The account already has three lists with a mix of done and open items, so you can start straight away. You can also create your own account at `/auth/signup`.

## What was built

**Authentication**
- Sign up with email and password, log in, log out
- Session persists across page refreshes (7 days) until logout or expiry
- Signed-out visitors cannot reach any list data and are redirected to the login page
- Clear errors for empty fields, invalid email, short password, wrong credentials and duplicate accounts

**Lists**
- Create, rename and delete lists (deleting asks for confirmation)
- Each user sees only their own lists
- Each list card shows how many items are still open

**Items**
- Add, edit, tick and untick, and delete items
- Done items are struck through and moved to the bottom
- Open-item count on every list

**Data**
- Everything is stored on the server (Postgres), so the same lists show on any browser or device
- A user can never read or change another user's data, including by editing URLs or requests

**Extras (stretch goals)**
- Filter a list by All / Open / Done, plus a "Clear completed" button
- Due dates on items, with overdue items highlighted
- Dark mode (the choice is remembered)
- Landing page with sign in / sign up links

**Also**
- Responsive: works on phone and desktop
- Passwords are never stored in plain text; secrets are not in the repository; all traffic is HTTPS

## Stack and hosting

- **Framework:** Next.js 16 (App Router, Server Actions), TypeScript
- **Styling:** Tailwind CSS 4, Space Grotesk font
- **Database:** Neon Postgres with Drizzle ORM
- **Auth:** bcryptjs for password hashing (cost 12), jose for a signed JWT stored in an httpOnly, Secure, SameSite=Lax cookie
- **Validation:** zod, on the server for every input
- **Hosting:** Vercel (app) and Neon (database)

## How security works

- Passwords are hashed with bcrypt; only the hash is stored.
- The session token is in an httpOnly cookie, so browser JavaScript cannot read it.
- Every database query is scoped to the logged-in user's ID. Lists are filtered by owner, and items are only reachable through lists the user owns. Opening or requesting another user's list or item returns a 404 or an error and no data.
- IDs are UUIDs, so they cannot be guessed.
- Login errors are generic ("Invalid email or password") so they do not reveal which emails exist.
- Secrets live only in environment variables; `.env.local` is git-ignored and `.env.example` documents what is needed.

## Run locally

Requirements: Node.js 20+ and a free [Neon](https://neon.tech) Postgres database.

```bash
git clone https://github.com/koji2254/aki-todo-app.git
cd aki-todo-app
npm install
cp .env.example .env.local
```

Edit `.env.local`:

```dotenv
DATABASE_URL="postgresql://USER:PASSWORD@HOST/neondb?sslmode=require"
JWT_SECRET="any long random string, e.g. from: openssl rand -base64 48"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

Then create the tables, optionally add the demo account, and start the app:

```bash
npx drizzle-kit migrate
npm run seed      # optional: creates judge@test.com / judge1234 with sample data
npm run dev
```

Open http://localhost:3000.

## Project layout

```
app/
  page.tsx            landing page
  auth/               login and signup pages
  app/lists/          lists page and single list page (protected)
  actions/            server actions (auth, lists, items)
  lib/                session, data access, validation
  db/                 Drizzle client and schema
proxy.ts              redirects signed-out visitors
scripts/seed.ts       demo account and sample data
```

## Known issues

- No password reset or "sign in with Google/GitHub".
- No rate limiting on login attempts.
- Items cannot be reordered by drag and drop (they are sorted by status and due date).
- Lists cannot be shared between users.