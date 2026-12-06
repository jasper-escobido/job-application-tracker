import pool from '@/lib/db';

export default async function Home() {
  const { rows } = await pool.query('SELECT * FROM applications');
  return <pre>{JSON.stringify(rows, null, 2)}</pre>;
}