import pool from '@/lib/db';
import ApplicationForm from '@/components/ApplicationForm';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const result = await pool.query(`SELECT id, company, role_title, status, to_char(date_applied, 'YYYY-MM-DD') as date_applied, to_char(follow_up_date, 'YYYY-MM-DD') as follow_up_date FROM applications ORDER BY date_applied DESC, created_at DESC`);

  return (
      <div>
          {result.rows.length === 0 ?  <p>No applications yet</p> :
            <ul>
              {result.rows.map((data) => (
              <li key={data.id}>
                {data.company}, {data.role_title}, {data.status}, {data.date_applied}, {data.follow_up_date ?? '-'}
              </li>
                ))}
            </ul>
          }

        <ApplicationForm />

      </div>
  );
}