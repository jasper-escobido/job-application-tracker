# PROGRESS

_Last updated: 2026-12-10_

## Where we are
Slices 1, 2 and 3 are done. Next: slice 4 (status changes + overdue
follow-up highlight).

## Done and verified
- Next.js app (JavaScript, App Router, plain CSS, ESLint; no Tailwind, no Cache Components)
- `.env` ignored, `.env.example` committed (checked with git check-ignore)
- docker-compose.yml runs Postgres 16; DB user is jobtracker_user
- Migration 001 applied; applications table and CHECK constraint tested
- lib/db.js exports one shared Pool (cached on globalThis)
- List page (app/page.js): company, role, status, date applied, follow-up
  date; newest first; empty-state message; Delete button and Edit link per row
- POST /api/applications validates and inserts. curl: valid 201; missing
  date_applied 400; impossible follow_up_date 400
- components/ApplicationForm.js ('use client'): used for add and edit.
  Optional `application` prop sets starting values, method (POST/PUT), URL,
  button text, and what happens after success (add: reset; edit: go to list).
  Date applied defaults to today (Asia/Manila) in add mode only.
- Delete: app/action.js (Server Action `deleteApplication`, validates id,
  revalidatePath) + components/DeleteButton.js (confirm() then action).
  Browser-tested: Cancel keeps the row; OK removes it without a manual reload.
- Edit page: app/applications/[id]/edit/page.js loads one row; bad id
  (`abc`) and missing id (`99999`) show "Application not found."
- PUT /api/applications/[id] (app/api/applications/[id]/route.js) validates
  and updates. curl: valid id 200; missing id 404; bad id 400; missing
  company 400
- Browser-tested edit: save changes works, validation error shows and stays
  on the edit page, add form still works, no duplicate rows
- `npm run build` passed after slice 3 (Next.js 16.4.6)

## Not yet tested / known gaps
- Validation is duplicated in POST and PUT; could move to a shared function
- Time zone 'Asia/Manila' is hardcoded in three places (form, POST, PUT)
- Invalid JSON or non-text company/role would give 500, not 400
- job_link is not validated on the server
- Server-down and 500 cases show a generic message; console.log(err) is
  still in the form's catch block
- deleteApplication: no check that the row existed; failure shows a generic alert
- Browser check of a future date (route message shown on screen)
- The database may hold test rows

## Start / stop routine
Start: `docker compose up -d`, then `npm run dev` (http://localhost:3000)
Stop: Ctrl+C for the dev server; `docker compose stop` (data is kept)

## Next (slice 4: status changes + overdue follow-up highlight)
1. Decide the flow first (change status from the list or only in the edit form?)
2. Decide what "overdue" means (follow_up_date before today, in Manila time)
3. Test in the browser, then run `npm run build`

## Resume prompt (paste into a new chat; attach SPEC.md, PROGRESS.md,
## LEARNING_NOTE.md, app/page.js, app/action.js,
## app/api/applications/route.js, app/api/applications/[id]/route.js,
## app/applications/[id]/edit/page.js, components/ApplicationForm.js,
## components/DeleteButton.js)
I'm building a job application tracker (Next.js, JavaScript, Postgres via pg,
Docker). I'm learning, so explain the why, teach terminal commands, and don't
edit files unless I say so. Read the attached docs, check them against my
actual files, tell me where we left off, and continue with the next step.