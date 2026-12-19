ALTER TABLE applications
  ADD COLUMN user_id INTEGER REFERENCES users(id) ON DELETE CASCADE;

CREATE INDEX applications_user_id_idx ON applications (user_id);