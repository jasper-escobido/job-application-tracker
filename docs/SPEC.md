# Job Application Tracker — SPEC

## Goal
A personal tool to track my job applications, and a portfolio project.
One core loop: add an application -> update its status -> see what needs follow-up.

## Stack
Next.js (App Router), React, JavaScript, plain CSS, PostgreSQL via `pg`
(plain SQL), manual SQL migrations in db/migrations/, Docker Compose for
local Postgres.
Writes use API routes (chosen for HTTP practice); delete uses a Server Action
(slice 3) for comparison.
UI components live in components/; app/ is for routes.

## Data model (v1): `applications` table
id, company*, role_title*, status* (applied | interview | offer | rejected),
date_applied* (user-editable, defaults to today), follow_up_date,
job_link, job_description, notes, created_at
(* = required)

## MVP slices (build in order, each must work end to end)
1. Local Postgres + table + list page showing applications (completed)
2. Add application form (with validation) (completed)
3. Edit and delete (completed)
4. Status changes + overdue follow-up highlight (completed)
5. Filter and sort (completed)
6. Simple stats page (completed)
7. Auth (completed)

## Auth decisions
Email + password (bcryptjs, cost 10). Sessions in a `sessions` table; random
64-char id in an HttpOnly, SameSite=lax cookie, 7-day expiry. `user_id` always
comes from the session, never the request. Every query filters by user_id.

## Not now
Email integration, browser extension, AI features, calendar sync,
team sharing, structured requirements/skill matching, status history.

## Rules
- Validation: required fields, status must be one of four values,
  date_applied cannot be in the future.
- Dates are sent explicitly by the form, not left to the DB default.