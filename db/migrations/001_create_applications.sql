CREATE TABLE applications (
  id               SERIAL PRIMARY KEY,
  company          TEXT NOT NULL,
  role_title       TEXT NOT NULL,
  status           TEXT NOT NULL DEFAULT 'applied'
                   CHECK (status IN ('applied', 'interview', 'offer', 'rejected')),
  date_applied     DATE NOT NULL DEFAULT CURRENT_DATE,
  follow_up_date   DATE,
  job_link         TEXT,
  job_description  TEXT,
  notes            TEXT,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT now()
);

