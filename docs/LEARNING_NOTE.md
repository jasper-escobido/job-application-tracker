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
- **Migrations** — numbered SQL files in db/migrations/ that record how
  the schema changed. Never edit an old one; add a new file instead.

## Tooling
- **pg (node-postgres)** — lets JS send plain SQL to Postgres.
- **Docker volume** — keeps database data when the container is removed.

## Decisions from user
- Plain JavaScript first; TypeScript gradually after the MVP.

## Secrets & config
- **.env vs .env.example** — .env holds real credentials and is gitignored;
  .env.example is committed with fake values to document required variables.
- **process.env** — how code reads env values, so no secrets live in source.
- **Gotcha:** NEXT_PUBLIC_ variables are exposed to the browser. A secret
  committed once stays in git history, so rotate it instead of just deleting.

  ## Docker
- **Image / container / volume** — image = template (postgres:16); container =
  running instance; volume = storage outside the container so data survives.
- **Port mapping "5432:5432"** — your machine : container. Lets the app reach
  Postgres at localhost:5432.
- **docker-compose.yml** — a long `docker run` saved as a file in the repo.
- **Gotcha:** POSTGRES_* vars apply only when the volume is first created.
  `down` keeps data; `down -v` deletes it.

## Connection string
- **postgres://USER:PASSWORD@HOST:PORT/DATABASE** — how pg knows where and as
  whom to connect. Host is localhost because Docker publishes the port there.

## Terminal commands
- docker compose up -d / ps / logs / exec db psql -U -d -c / down (-v) 
- git check-ignore -v <file> / git status