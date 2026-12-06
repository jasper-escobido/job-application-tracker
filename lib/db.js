import { Pool } from 'pg';

let pool = globalThis.pgPool;

if (!pool) {
  pool = new Pool({ connectionString: process.env.DATABASE_URL });
}

if (process.env.NODE_ENV !== 'production') {
  globalThis.pgPool = pool;
}

export default pool;