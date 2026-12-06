# PROGRESS

_Last updated: 2026-12-06_

## Where we are
Planning done. Project created. Postgres runs locally in Docker.
No applications table yet; no app code beyond the starter.

## Done and verified
- Next.js app (JavaScript, App Router, plain CSS, ESLint; no Tailwind, no Cache Components)
- .env ignored, .env.example committed (checked with git check-ignore)
- docker-compose.yml runs Postgres 16; `SELECT 1` works through psql
- DB user is jobtracker_user


## Next (slice 1)
1. Write db/migrations/001_create_applications.sql and run it with psql
2. Install `pg`, write lib/db.js
3. List page that reads applications

## Open decisions
- Server Actions or API routes (decide at slice 1)

## Last session
Set up Docker + env and learned what each piece and command does.

## Resume prompt (paste into a new chat, attach SPEC.md + PROGRESS.md)
I'm building a job application tracker (Next.js, JavaScript, Postgres via pg,
Docker). I'm learning, so explain the why and don't edit files unless I
say so. Read the attached docs, check them against my actual files, tell me
where we left off, and continue with the next step.