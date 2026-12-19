import pool from '@/lib/db';
import ApplicationForm from '@/components/ApplicationForm';
export const dynamic = 'force-dynamic';
import { getCurrentUser } from '@/lib/session';
import { redirect } from 'next/navigation';

export default async function EditPage({ params }) {
  const user = await getCurrentUser();
  if (!user) redirect('/login');
  const { id } = await params;
  const numericId = Number(id)

 if (!Number.isInteger(numericId)) {
    return <p>Application not found.</p>
  }

 
 const result = await pool.query(`SELECT id, company, role_title, status, to_char(date_applied, 'YYYY-MM-DD') as date_applied, to_char(follow_up_date, 'YYYY-MM-DD') as follow_up_date, job_link, job_description, notes FROM applications WHERE id= $1 AND user_id = $2`,
    [numericId, user.id]
 );


  if (result.rows.length === 0) {
    return <p>Application not found.</p>
  }


  return <ApplicationForm application={result.rows[0]}/>
}