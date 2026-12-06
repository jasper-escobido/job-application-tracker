# LEARNING NOTE

Format: concept — what it is — why it matters here — gotcha (if any)

## Database
- **NOT NULL** — the database rejects a row without this value. Used for
  company, role_title, status, date_applied. Optional fields stay nullable
  because they get filled in later.
- **DEFAULT** — value used only when none is sent. The form still sends
  date_applied explicitly. Gotcha: CURRENT_DATE uses the DB server's
  timezone (UTC in Docker), so "today" can differ from the user's today.
- **CHECK constraint** — limits a column to allowed values (status).
  Protects the data from typos even if app code has a bug.
- **SERIAL / sequence** — SERIAL uses a separate counter (sequence). It is not
  rolled back when an insert fails, so ids can have gaps. An id is a label,
  not a row count. DELETE doesn't reset it; TRUNCATE ... RESTART IDENTITY does.
- **Migrations** — numbered SQL files in db/migrations/ that record how
  the schema changed. Never edit an old one; add a new file instead.
- **Migration vs database** — the .sql file is just text. The table exists
  only because the file was run. Editing an applied file changes nothing;
  add a new migration (ALTER TABLE) instead.

## Docker
- **Image / container / volume** — image = template (postgres:16); container =
  running instance; volume = storage outside the container so data survives.
- **Port mapping "5432:5432"** — your machine : container. Lets the app reach
  Postgres at localhost:5432.
- **docker-compose.yml** — a long `docker run` saved as a file in the repo.
- **Gotcha:** POSTGRES_* vars apply only when the volume is first created.
  `down` keeps data; `down -v` deletes it.

## Secrets & config
- **.env vs .env.example** — .env holds real credentials and is gitignored;
  .env.example is committed with fake values to document required variables.
- **process.env** — how code reads env values, so no secrets live in source.
- **Connection string** — postgres://USER:PASSWORD@HOST:PORT/DATABASE. How pg
  knows where and as whom to connect. Host is localhost because Docker
  publishes the port there.
- **Gotcha:** NEXT_PUBLIC_ variables are exposed to the browser. A secret
  committed once stays in git history, so rotate it instead of just deleting.

## Node + Postgres
- **pg (node-postgres)** — lets JS send plain SQL to Postgres.
- **Connection pool** — opens a few connections once and reuses them; opening
  one per query is slow. pool.query() borrows and returns one automatically.
- **globalThis pool** — dev hot reload re-runs modules and would create a new
  pool each time, leaking connections until "too many clients". Caching on
  globalThis reuses one. (Production has no hot reload, so no caching needed.)
- **Chosen names vs library names** — `pgPool` is an arbitrary label I chose on
  globalThis. `Pool` and `connectionString` are defined by pg and must match
  exactly. A misspelled option key is silently ignored.
- **Server Component** — runs only on the server, so it can query the DB
  directly. The browser never sees DATABASE_URL.
- **Gotcha:** pg turns DATE columns into JS Date objects; JSON conversion uses
  UTC, so the day can appear shifted in some timezones.

## Terminal commands
- docker compose up -d / ps / logs / exec db psql -U -d -c / down (-v)
- **docker compose exec vs docker exec** — same job; compose uses the service
  name and opens a terminal by default (-T turns it off for piped input).
- **psql shortcuts** — \dt, \d <table>, \q (not SQL, no semicolon).
- git check-ignore -v <file> / git status

## Decisions
- Plain JavaScript first; TypeScript gradually after the MVP.
- Plain CSS (no Tailwind) to practice rem, em, px, clamp.
- Cache Components (Next.js caching model) skipped for the MVP; our data must
  be fresh. Revisit after the MVP.