# PROGRESS

_Last updated: 2026-12-08_

## Where we are
Slice 1 is done. Slice 2 is in progress: the POST API route works; the form
is next.

## Done and verified
- Next.js app (JavaScript, App Router, plain CSS, ESLint; no Tailwind, no Cache Components)
- .env ignored, .env.example committed (checked with git check-ignore)
- docker-compose.yml runs Postgres 16; DB user is jobtracker_user
- Migration 001 applied; applications table and CHECK constraint tested
- lib/db.js exports one shared Pool (cached on globalThis)
- List page (app/page.js): company, role, status, date applied, follow-up
  date; newest first (date_applied, then created_at)
- `npm run build` passed with the list page (not rerun since adding the route)
- POST /api/applications (app/api/applications/route.js) validates and inserts.
  Checked with curl: valid request 201; missing date_applied 400; impossible
  follow_up_date 400

## Not yet tested / known gaps
- Empty state on the list page
- Route checks for missing company or role, bad status, future date
- Invalid JSON or non-text company/role would give 500, not 400
- job_link is not validated on the server
- "Today" is the server's date; revisit before deploying
- The database may hold test rows

## Start / stop routine
Start: `docker compose up -d`, then `npm run dev` (http://localhost:3000)
Stop: Ctrl+C for the dev server; `docker compose stop` (data is kept)

## Next (slice 2)
1. app/ApplicationForm.js ('use client') with all eight fields; input names
   match the route. Show it in both returns of page.js
2. Submit with fetch, show the route's error message, refresh the list
3. Test in the browser, then run `npm run build`

## Resume prompt (paste into a new chat, attach SPEC.md, PROGRESS.md,
## LEARNING_NOTE.md, page.js, route.js and ApplicationForm.js if started)
I'm building a job application tracker (Next.js, JavaScript, Postgres via pg,
Docker). I'm learning, so explain the why, teach terminal commands, and don't
edit files unless I say so. Read the attached docs, check them against my
actual files, tell me where we left off, and continue with the next step.