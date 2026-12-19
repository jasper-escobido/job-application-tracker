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
- **Changing compose** — `up -d` recreates the container, volume kept.
  Patch updates: `pull` then `up -d`. Major Postgres versions can't read an
  old volume: dump/restore, or wipe if there is no data.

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
- **DATE display** — pg turns DATE columns into JS Date objects, which can
  shift a day across timezones and can't be rendered directly by React.
  Use to_char(col, 'YYYY-MM-DD') AS col to get plain text.
- **Pool size** — pg's Pool defaults to max 10 connections; Postgres allows 100
  by default. Each app instance has its own pool.
- **Pool vs Client** — Pool for web apps; Client (one connection) for scripts.
- **lib/db.js is a convention** — the point is one shared pool, not the filename.
- **Parameterized queries** — use $1, $2 with a values array; never paste user
  input into SQL strings (SQL injection).
- **async/await** — pool.query returns a Promise; await waits for it.
  `const { rows } = ...` destructures the rows property.
- **Server-only** — lib/db.js is imported only from server code, never from a
  'use client' component.
  - **Pool = reuse + cap** — reuses connections (skips slow setup) and caps them
  (default 10). When all are busy, queries wait in line instead of failing.
- **Why $1 works** — SQL and values are sent separately, so a value is only
  ever data. It also fixes innocent input like O'Reilly, not just attacks.
- **Limit of $1** — values only, not table/column names or ASC/DESC. For those
  (e.g., sorting), check the input against an allowed list.

## Terminal commands
- docker compose up -d / ps / logs / exec db psql -U -d -c / down (-v)
- **docker compose exec vs docker exec** — same job; compose uses the service
  name and opens a terminal by default (-T turns it off for piped input).
- **psql shortcuts** — \dt, \d <table>, \q (not SQL, no semicolon).
- git check-ignore -v <file> / git status

## Rendering lists
- **force-dynamic** — renders the page on every request, so DB data isn't
  frozen at build time. Build output: ƒ = per request, ○ = pre-built.
- **result.rows** — pg returns an object; rows is the array you .map over.
- **key** — unique id so React can tell list items apart.
- **??** — fallback used only for null or undefined.
- **Quotes** — backticks around the whole query in JS; single quotes for
  text inside SQL.

## API routes & validation
- **Route file** — app/api/applications/route.js serves /api/applications.
  The exported function name (POST) is the HTTP method it handles.
- **Status codes** — 201 created, 400 bad input, 500 server crashed.
- **Server-side validation** — anyone can call the route directly, so browser
  checks are only a convenience.
- **Guard clauses** — one `if` per rule, return early. Code below can trust
  what was checked.
- **!** — "not". Return the error when the value is NOT valid.
- **Optional field** — `value && !isValid(value)`: check only if sent.
- **?.** and **|| null** — safe access when a field is missing; save an empty
  optional field as NULL.
- **Regex** — describes the shape of text. ^ start, \d digit, {4} four times,
  $ end. Shape only: 9999-99-99 matches.
- **RETURNING id** — the INSERT hands back the new row's id in result.rows.
- **500 after a write** — the row may already be saved. Read the dev server
  terminal for the error.
- **curl** — -i show status, -X method, -H header, -d body. Read the error
  message, not just the status, to know which check failed.
- **trim()** — removes outer spaces, so "   " counts as empty.
- **rows / rows[0] / rows.length** — all rows / first row / row count.
- **toISOString()** — Date to UTC text; used to catch dates that roll over.
- **Time zones** — 'en-CA' sets only the date format. Vercel defaults to UTC,
  so pass { timeZone: 'Asia/Manila' } to get my "today".

## Decisions
- Plain JavaScript first; TypeScript gradually after the MVP.
- Plain CSS (no Tailwind) to practice rem, em, px, clamp.
- API routes for writes (add, edit) for HTTP practice; Server Action for
  delete to compare. Both are public endpoints and need server-side validation.
- Cache Components (Next.js caching model) skipped for the MVP; our data must
  be fresh. Revisit after the MVP.

  ## Forms & client components
- **'use client'** — marks a file as browser code, so it can hold state and
  handle events. Applies per file. page.js stays a Server Component.
- **components/ folder** — a convention: app/ is for routes, components/
  for reusable UI. Imported with the @/ alias.
- **Controlled input** — value comes from state, onChange updates state.
  State is the single source of truth. Start values must not be undefined.
- **[e.target.name]** — computed key: one handler serves every field. Input
  `name` must match the route's field names. Gotcha: a typo fails silently.
- **...form (spread)** — copies the old fields so one changes. State is
  replaced, never mutated.
- **Adjust vs replace** — adjusting one field: `prev => ({ ...prev, x })`.
  Replacing everything (reset): build from the starting object.
- **onSubmit** — belongs on the <form>, not the button. On a button it never
  fires and the browser reloads the page.
- **e.preventDefault()** — stops the default page reload on submit.
- **fetch vs curl** — fetch(url, { method, headers, body }). `-X` is method,
  `-H` is headers (plural), `-d` is body. body must be a string:
  JSON.stringify(obj). Gotcha: unknown option keys are ignored silently.
- **fetch and errors** — fetch only throws on network failure. A 400 or 500
  is a normal response: check `response.ok`. response.json() is a Promise too.
- **Error as state** — a message that changes on screen is state.
  setError('') at the start of each submit; show with `{error && <p>..</p>}`.
- **Guard clause in a handler** — `if (!response.ok) { setError(...); return; }`
  so the success code below only runs on success.
- **try/catch** — catch handles failures an `if` can't see (server down,
  non-JSON body). Variables declared with const inside try are not visible
  outside it, so wrap everything that uses them. Handlers don't return
  values to anyone: the catch sets state instead.
- **router.refresh()** — from next/navigation (not next/router, which is the
  old Pages Router). Re-runs the server component so the list updates.
- **Ternary in JSX** — `{cond ? A : B}` replaces if/else inside JSX. Put
  things that always show outside it.
- **Typos fail silently** — `legth` gives undefined, not an error. When code
  "does nothing", suspect a misspelled name.

## Hydration & effects
- **Hydration** — the server renders HTML, then the browser re-runs React
  over it and expects the same result. A different value (like a date
  computed in UTC vs Manila) causes a mismatch error.
- **useEffect(fn, [])** — runs in the browser only, once, after the first
  render. Use it for browser-only values. Hooks go at the top level of the
  component, never inside if or other functions.
- **Order of render** — server and first browser render use date_applied: '';
  the effect then sets today and React re-renders.
- **Helper function** — one getToday() used in two places so the logic can't
  drift apart.
- **Gotcha:** the route must use the same time zone as the form, or it can
  reject today's date between 00:00 and 08:00 in Manila.

  ## Server Actions, dynamic routes, reusing a form
- **Server Action** — an async function in a file marked `'use server'`; a
  client component calls it like a normal function. No URL, fetch, or status
  codes. Gotcha: it is still a public endpoint, so validate inside it.
- **'use server' vs 'use client'** — `'use client'` = renders and reacts in the
  browser. `'use server'` = functions that run on the server when the browser
  triggers them. No directive = Server Component (the App Router default).
- **revalidatePath('/')** — server-side way to say the page is stale so the
  list re-renders. Does the job of `router.refresh()` from the browser side.
- **actions.js is a convention** — unlike route.js, the filename isn't special.
- **Props are one object** — `function X({ id })` destructures it;
  `function X(props)` uses `props.id`. Same thing. For my own props the name is
  free but both sides must match; a mismatch gives undefined, no error.
- **params** — the name is fixed by Next.js. `[id]` in the folder name is the
  placeholder; `const { id } = await params` (a Promise). The `id` name comes
  from the folder name.
- **URL values are strings** — convert with `Number(id)` and guard with
  `Number.isInteger` BEFORE the query. A guard only protects code below it.
- **confirm()** — a browser function (not language-level): shows OK/Cancel and
  returns true/false. Needs a client component.
- **Link vs <a>** — `Link` from next/link navigates without a full reload.
- **Reuse a form with an optional prop** — `application` is undefined in add
  mode, an object in edit mode. Initial state: a ternary. Nullable DB columns
  come back as null, so use `?? ''` for controlled inputs.
- **Truthiness gotcha** — `if ([application])` is always true (an array is
  truthy). The condition is the bare value; `[ ]` belongs only at the end of
  useEffect.
- **useEffect guard** — return early in edit mode so the "today" default
  doesn't overwrite the saved date.
- **Template literals** — only backticks make `${...}` work; single quotes send
  the literal text. When a request looks wrong, check DevTools > Network.
- **UPDATE** — `SET col = $n ... WHERE id = $9`; no WHERE updates every row.
  Values array order must match $1..$n. Use `result.rowCount` (not rows) to
  detect "nothing updated" and return 404; 400 is for bad input.
- **Silent bugs** — a function missing its final `return` gives undefined
  (falsy); a wrong table name or a typo like `leght` fails quietly or late.
  Read the curl response and the dev server terminal first.

  # Learning Note: Status changes and overdue highlight
**Date:** 2026-12-12

## Core Idea
- **Derived, not stored:** "overdue" depends on today's date, so it is
  computed on each render (`follow_up_date && follow_up_date < today &&
  status !== 'offer' && status !== 'rejected'`), never saved as a status.
  Each yes/no question is one `&&` piece.
- **PUT vs PATCH:** PUT replaces the whole record (all fields sent). PATCH
  changes only the fields sent. A status dropdown only knows the status, so
  it uses PATCH, with its own validation and `WHERE id`.
- **Client component with props:** StatusSelect needs no useState or
  useEffect. The value comes from the `status` prop, and `router.refresh()`
  brings back the new one from the server.

## The Trap I Hit
- `status !== 'offer' || 'rejected'` looks like "not offer or rejected", but
  JS reads `'rejected'` as its own test, and a non-empty string is always
  true, so every row passed. Both sides of every comparison must be written
  out: `status !== 'offer' && status !== 'rejected'`.
- A stray comma in `SET status = $1, WHERE ...` gave a 500. Postgres reports
  the error at the token AFTER the real mistake, and the details are in the
  dev server terminal, not in curl.

## Recall Check
**Q1:** What does `status !== 'offer' || 'rejected'` give when status is
`'rejected'`?

<details>
<summary>Reveal Answer</summary>
`false || 'rejected'` gives `'rejected'`, which counts as true. The row
passes the check, which is the bug.
</details>

**Q2:** Why does `PUT` with only `{ "status": "interview" }` fail in this app,
and what could happen in a looser API?

<details>
<summary>Reveal Answer</summary>
Here, validation returns 400 "Company name is missing" before any SQL runs. A
looser API could treat the missing fields as "no value" and blank them or hit
a NOT NULL error.
</details>

## Filter & sort (URL as state)
- **searchParams** — prop name fixed by Next.js; a Promise, so `await` it.
  Comes from the query string (`params` comes from the folder name). Values
  are strings, or an array if the key repeats, or undefined.
- **URL is the source of truth** — a server component can't see browser
  state. Links change the URL, Next re-runs page.js with new searchParams.
- **Allowlist** — user picks a key, only my code writes SQL. Status: check
  with STATUSES.includes (array fails safely). Sort: SORTS object + keys.
  $1 works for values only, never ORDER BY / column names.
- **Object.hasOwn(SORTS, x)** — checks only my own keys. `SORTS[x]` is truthy
  for 'constructor' (inherited), so it is not a safe check.
- **Build a query from optional pieces** — conditions[] and values[]; push
  the value FIRST, then `$${values.length}` gives the right number. Collect
  all conditions, then build WHERE once (`join(' AND ')`).
  Gotcha: a collecting `if` placed after the WHERE is built is ignored, and
  the extra value makes Postgres fail (params count mismatch).
- **Concatenating SQL** — keep the leading space in each piece, or words
  merge (`applicationsWHERE`). Dropping `ORDER BY` text gave a 500.
- **buildHref** — URLSearchParams adds a key only when it has a real value.
  Every link must pass ALL current slots (status, sort, overdue) or it
  silently resets the one it forgot.
- **Overdue in SQL** — `follow_up_date < $n AND status NOT IN (...)`. SQL uses
  `<>`/`NOT IN`/`AND`, not `!==`/`||`. NULL < date is unknown, so rows with
  no follow-up date drop out.
- **?overdue=1** — the URL is text, so test `=== '1'`; anything else is off.
- **Nav outside the ternary** — things that must always show (filter links)
  go outside `cond ? A : B`, or an empty result hides them.
- **Shared constant vs function** — export a value that never changes
  (`export const STATUSES`); use a function when the answer can change
  (`getToday()`). Keep data files free of JSX.
- **"X is not defined"** — each file must import its own names. Check:
  declared here, imported here, or built in. Read which FILE the error names.
- **Refactor** — change structure, keep behavior; same tests pass = safe.

## Stats page (SQL counting)
- **COUNT(*) vs COUNT(col)** — COUNT(*) counts rows; COUNT(col) skips NULLs.
  Used for "with a follow-up date" without a WHERE.
- **GROUP BY** — one result row per distinct value. Without it, the whole
  table is one bucket and you get one number. Gotcha: a value with no rows
  never appears, so "rejected: 0" is missing from the result.
- **bigint** — pg returns COUNT as a string. Use `COUNT(*)::int AS total`
  so JS gets a real number. AS names the column; the name only has to be
  unique within one query's result.
- **Fill the gaps from a fixed list** — loop over STATUSES, then
  `rows.find((row) => row.status === s)` for the matching row. Compare to
  the current item (`s`), never to the whole array.
- **find() returns undefined when nothing matches** — `match?.total ?? 0`.
  `?.` stops a crash on undefined; `??` supplies the fallback. Showing the
  whole `match` object crashes React (objects can't render).
- **One block, many runs** — the code inside .map is written once and runs
  once per item, with a fresh variable each time (like `isOverdue`).
- **Same list, two homes** — STATUSES (code) and the CHECK constraint (DB)
  must be kept in sync by hand. Changing the list means a new migration.
- **Static paths** — a folder name becomes the URL (app/stats/page.js is
  /stats); plain links need no buildHref when they carry no state.

  ## Auth (slice 7)
- **Authentication vs authorization** — who are you vs what may you touch.
  Login proves the first; `AND user_id = $n` in every query enforces the second.
- **user_id from the session, never the request** — otherwise anyone could
  write into someone else's account.
- **Password hash** — one-way scramble. bcrypt adds a random salt stored inside
  the hash, so `compare` re-scrambles the attempt with it. Look up by email
  only; you can't SELECT by hash.
- **Sessions** — random id saved in the DB and in an HttpOnly cookie.
  Logout must delete both the row and the cookie.
- **Cookie flags** — httpOnly (JS can't read), secure (HTTPS only),
  sameSite lax (limits cross-site sends).
- **Same message + same timing** — generic 401, plus a dummy compare, so
  attackers can't learn which emails exist.
- **Status codes** — 401 not logged in, 404 not yours (hides existence), 409 duplicate.
- **Guards inside the function** — top-level code runs once at load, not per request.
- **Backfill** — add nullable column, fill old rows (UPDATE ... WHERE ... IS NULL),
  then SET NOT NULL. Postgres refuses if NULLs remain.
- **ADD vs ALTER COLUMN** — ADD creates a column; ALTER changes an existing one.
- **Test both effects** — a 404 or 401 only proves the response; check the DB
  to prove nothing changed.