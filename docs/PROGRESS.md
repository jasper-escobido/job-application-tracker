# PROGRESS

_Last updated: 2026-12-20_

## Where we are
Slices 1-7 are done..

## Done and verified (Latest: slice 7)
- Setup: Next.js 16.4.6 (JavaScript, App Router, plain CSS, ESLint), Postgres 16
  in Docker, migration 001, shared Pool in lib/db.js, `.env` ignored
- List page (app/page.js): newest first, empty state, Edit and Delete per row
- Add and edit: ApplicationForm.js with POST and PUT routes (curl and browser
  tested)
- Delete: Server Action in app/action.js + DeleteButton.js (browser tested)
- Overdue highlight: follow_up_date before today (Manila) and status not
  offer/rejected. Red left border + "Overdue" text. Four cases tested.
- PATCH /api/applications/[id] updates status only. curl: 200, 400 (bad
  status), 404 (missing id), 400 (bad id)
- StatusSelect.js changes status from the list. Browser tested: success
  and server-down
- lib/date.js exports getToday()
- `npm run build` passed after slice 4
- Status filter, sort (newest / oldest / followup) and overdue filter, all
  read from the URL (searchParams). Invalid values fall back to defaults.
- Sort uses an allowlist object (SORTS) checked with Object.hasOwn; only my
  own SQL text reaches ORDER BY.
- Query built from conditions[] and values[]; WHERE is built once at the end.
- buildHref(status, sort, overdue) keeps all three choices in every link.
- Empty state: "No {status} applications" when a filter is active.
- Shared STATUSES in lib/statuses.js, used by page.js, POST, PUT/PATCH and
  both selects.
- Browser tested: each filter, sort, combinations, bad values.
- `npm run build` passed after slice 5 
- Stats page (app/stats/page.js, Server Component): total applications,
  applications with a follow-up date, overdue count (same rule as the list,
  today passed as $1), and per-status counts via GROUP BY. All four statuses
  always show, with 0 filled in. Numbers checked against psql.
- Home page links to /stats; /stats links back to /.
- Migrations 002 (users, sessions), 003 (applications.user_id + index),
  004 (user_id NOT NULL, after backfilling old rows to user 1)
- lib/session.js: createSession, getCurrentUser, deleteSession
- Routes: /api/auth/signup (auto-login), login, logout, me
- Pages: /login, /signup (redirect home if logged in); AuthForm.js, LogOutButton.js
- Login: same 401 message for unknown email and wrong password; dummy hash
  keeps timing similar
- All pages, API routes and the delete action check the session and
  scope by user_id
- Two-account test passed: browser (list, stats, edit URL, logout, redirects)
  and curl (PATCH/PUT on another user's row = 404, row unchanged; no cookie = 401)

## Known gaps
- Validation rules are duplicated in POST and PUT (the status list is not)
- Invalid JSON or non-text company/role gives 500, not 400
- Very large ids would likely give 500 (not tested)
- job_link is not validated on the server
- StatusSelect has no "saving" state
- Form's catch block still has console.log(err)
- deleteApplication does not check that the row existed
- Overdue rule exists twice (SQL in page.js and isOverdue in the JSX)
- Empty message ignores the overdue filter (says "No applications yet")
- Status labels are lowercase in dropdowns and links
- Browser check of a future date message not done
- The database may hold test rows
- Overdue rule now exists three times (list SQL, list JSX, stats SQL), each
  with a hardcoded ('offer', 'rejected')
- Adding a status needs a new migration (the CHECK constraint is a separate
  copy of STATUSES) and a review of the hardcoded overdue lists
- Stats queries run one after another (could run together later)
- No shared nav bar yet (belongs in app/layout.js with the styling pass)
- No rate limiting on login/signup (brute force possible)
- Expired sessions are never deleted from the sessions table
- Applications routes: request.json() unguarded (invalid JSON gives 500)
- No "saving" state on ApplicationForm (double submit created a duplicate)
- Signup says "already registered" (reveals which emails exist)
- Production still needs: hosted Postgres, DATABASE_URL, check Secure cookie
- Page title is still "Create Next App"; no shared nav yet

## Start / stop routine
Start: `docker compose up -d`, then `npm run dev` (http://localhost:3000)
Stop: Ctrl+C for the dev server; `docker compose stop` (data is kept)

## Next (slice 7: auth)
1. Plan first: login method, sessions, which routes to protect
2. Add user_id to applications (new migration, never edit 001)
3. Add the user_id filter to every query, including the stats ones

## Resume prompt (attach SPEC.md, PROGRESS.md, LEARNING_NOTE.md, app/page.js,
## components/StatusSelect.js, lib/date.js)
I'm building a job application tracker (Next.js, JavaScript, Postgres via pg,
Docker). I'm learning, so explain the why, teach terminal commands, and don't
edit files unless I say so. Give me hints and check my understanding before
moving to the next step. Read the attached docs, check them against my actual
files, tell me where we left off, and continue with the next step.