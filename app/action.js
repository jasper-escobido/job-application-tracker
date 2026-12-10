'use server';

import pool from '@/lib/db';
import { revalidatePath } from 'next/cache';

export async function deleteApplication(id) {
  if (!Number.isInteger(id)) {
    throw new Error('Invalid id');
  }

  await pool.query('DELETE FROM applications WHERE id = $1', [id]);

  revalidatePath('/');
}