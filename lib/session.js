import { randomBytes } from 'node:crypto';
import { cookies } from 'next/headers';
import pool from '@/lib/db';

const SESSION_DAYS = 7;

export async function createSession(userId) {
  const id = randomBytes(32).toString('hex');
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);

  await pool.query(
    'INSERT INTO sessions (id, user_id, expires_at) VALUES ($1, $2, $3)',
    [id, userId, expiresAt]
  );

  const cookieStore = await cookies();
  cookieStore.set('session', id, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    expires: expiresAt,
  });
}

export async function getCurrentUser() {
    const cookieStore = await cookies();
    const sessionId = cookieStore.get('session')?.value;

    if (!sessionId) return null;

    const result = await pool.query(`SELECT users.id, users.email FROM sessions JOIN users ON users.id = sessions.user_id WHERE sessions.id = $1 AND sessions.expires_at > now()`,
        [sessionId]
    );

    if (result.rows.length === 0) return null

    return result.rows[0];
    
}

export async function deleteSession() {
   const cookieStore = await cookies();
   const sessionId = cookieStore.get('session')?.value;

    if (!sessionId) return null;

    await pool.query(`DELETE FROM sessions WHERE id = $1`, [sessionId]);
    cookieStore.delete('session');

    return;
}