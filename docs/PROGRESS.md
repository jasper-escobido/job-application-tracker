# PROGRESS

_Last updated: 2026-12-10_

## Where we are
Slice 1 and slice 2 are done. Next: slice 3 (edit and delete).

## Done and verified
- Next.js app (JavaScript, App Router, plain CSS, ESLint; no Tailwind, no Cache Components)
- `.env ignored, .env.example` committed (checked with git check-ignore)
- docker-compose.yml runs Postgres 16; DB user is jobtracker_user
- Migration 001 applied; applications table and CHECK constraint tested
- lib/db.js exports one shared Pool (cached on globalThis)
- List page (app/page.js): company, role, status, date applied, follow-up
  date; newest first. Single return: ternary picks the empty-state message
  or the list; the form always renders below. Both states tested.
- POST /api/applications (app/api/applications/route.js) validates and inserts.
  curl: valid 201; missing date_applied 400; impossible follow_up_date 400
- components/ApplicationForm.js ('use client'): controlled inputs for all
  eight fields, handleSubmit with fetch, error state, try/catch, reset,
  router.refresh(). Browser-tested: empty submit shows "Company name is
  missing"; valid submit adds the row, clears the form, clears the old error;
  dev server stopped shows the generic error message
- Date applied defaults to today (Asia/Manila) via useEffect after mount,
  and again after each successful submit (helper getToday)
- `route.js uses { timeZone: 'Asia/Manila' };` `npm run build` passed after the form and route (Next.js 16.4.6)

## Not yet tested / known gaps
- Time zone is hardcoded in two files; consider one shared helper later
- Browser check of a future date (route message shown on screen)
- Route checks for missing role and bad status (status can't be bad via the form)
- Invalid JSON or non-text company/role would give 500, not 400
- job_link is not validated on the server
- Server-down and 500 cases show a generic message; console.log(err) is
  still in the catch block
- The database may hold test rows

## Start / stop routine
Start: `docker compose up -d`, then `npm run dev` (http://localhost:3000)
Stop: Ctrl+C for the dev server; `docker compose stop` (data is kept)

## Next (slice 3: edit and delete)
1. Decide the flow first (edit on its own page or inline; confirm on delete?)
2. Delete via a Server Action (SPEC plan, to compare with API routes)
3. Edit form can reuse ApplicationForm; decide how to pass existing values
4. Test in the browser, then run `npm run build`

## Resume prompt (paste into a new chat; attach SPEC.md, PROGRESS.md,
## LEARNING_NOTE.md, app/page.js, app/api/applications/route.js,
## components/ApplicationForm.js)
I'm building a job application tracker (Next.js, JavaScript, Postgres via pg,
Docker). I'm learning, so explain the why, teach terminal commands, and don't
edit files unless I say so. Read the attached docs, check them against my
actual files, tell me where we left off, and continue with the next step.