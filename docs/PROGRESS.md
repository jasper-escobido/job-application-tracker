# PROGRESS

_Last updated: 2026-12-11_

## Where we are
Slices 1-4 are done. Next: slice 5 (filter and sort).

## Done and verified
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

## Known gaps
- Validation is duplicated in POST and PUT
- PUT (and possibly POST) still computes today itself instead of getToday()
- Invalid JSON or non-text company/role gives 500, not 400
- Very large ids would likely give 500 (not tested)
- job_link is not validated on the server
- StatusSelect has no "saving" state
- Form's catch block still has console.log(err)
- deleteApplication does not check that the row existed
- Browser check of a future date message not done
- The database may hold test rows

## Start / stop routine
Start: `docker compose up -d`, then `npm run dev` (http://localhost:3000)
Stop: Ctrl+C for the dev server; `docker compose stop` (data is kept)

## Next (slice 5: filter and sort)
1. Decide which filters and sort options are useful
2. Decide where the choice lives (URL or component state)

## Resume prompt (attach SPEC.md, PROGRESS.md, LEARNING_NOTE.md, app/page.js,
## components/StatusSelect.js, lib/date.js)
I'm building a job application tracker (Next.js, JavaScript, Postgres via pg,
Docker). I'm learning, so explain the why, teach terminal commands, and don't
edit files unless I say so. Give me hints and check my understanding before
moving to the next step. Read the attached docs, check them against my actual
files, tell me where we left off, and continue with the next step.