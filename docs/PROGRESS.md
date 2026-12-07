# PROGRESS

_Last updated: 2026-12-06_

## Where we are
Planning done. Postgres runs in Docker, the `applications` table exists, and
the app can read from it through lib/db.js. app/page.js still holds temporary
test code (prints raw rows as JSON). No real UI yet.

## Done and verified
- Next.js app (JavaScript, App Router, plain CSS, ESLint; no Tailwind, no Cache Components)
- .env ignored, .env.example committed (checked with git check-ignore)
- docker-compose.yml runs Postgres 16; `SELECT 1` works through psql
- DB user is jobtracker_user
- Migration 001 applied; applications table verified; CHECK constraint tested
- `pg` installed; lib/db.js exports one shared Pool (cached on globalThis)
- Temporary page in app/page.js read a test row from the DB
- lib/db.js exports one shared Pool
- List page loads in the browser: company, role, status, date applied,
  follow-up date; newest first (date_applied, then created_at)
- `npm run build` passes; `/` is dynamic (ƒ)

Not yet tested: empty state ("No applications yet").
The database holds test rows.

## Start / stop routine
Start: `docker compose up -d`, then `npm run dev` (http://localhost:3000)
Stop: Ctrl+C for the dev server; `docker compose stop` (data is kept)

## Next (slice 2)
1. Decide: Server Actions or API routes
2. Plan the form fields and validation (rules in SPEC)
3. Build the form and save to the database

## List page behavior (draft, confirm next session)
- Shows every application, one per row or card
- Fields: company, role title, status, date applied, follow-up date
- Newest first by date_applied (proposal)
- Empty state: plain text like "No applications yet."
- Job description and notes are not in the list; they belong on the edit page later

## Open decisions
- Server Actions or API routes (decide at slice 2, when the form first saves data)

## Last session
Wrote and ran migration 001, tested the CHECK constraint, installed pg, wrote
lib/db.js, and verified a DB read from a Server Component. Defined the list
page behavior.

## Resume prompt (paste into a new chat, attach SPEC.md + PROGRESS.md)
I'm building a job application tracker (Next.js, JavaScript, Postgres via pg,
Docker). I'm learning, so explain the why, teach terminal commands, and don't
edit files unless I say so. Read the attached docs, check them against my
actual files, tell me where we left off, and continue with the next step.