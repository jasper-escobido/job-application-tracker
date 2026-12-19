'use server';

import pool from '@/lib/db';
import { revalidatePath } from 'next/cache';
import { getCurrentUser } from '@/lib/session';

export async function deleteApplication(id) {
  const user = await getCurrentUser();

  if (!user) {
    throw new Error('Not logged in')
  }

  if (!Number.isInteger(id)) {
    throw new Error('Invalid id');
  }

const result = await pool.query('DELETE FROM applications WHERE id = $1 AND user_id = $2', [id, user.id]);

if (result.rowCount === 0) {
  throw new Error('Application not found');
}

  revalidatePath('/');
}