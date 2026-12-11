import pool from '@/lib/db';
import ApplicationForm from '@/components/ApplicationForm';
import DeleteButton from '@/components/DeleteButton';
import StatusSelect from '@/components/StatusSelect';
import Link from 'next/link';
import { getToday } from '@/lib/date';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const result = await pool.query(`SELECT id, company, role_title, status, to_char(date_applied, 'YYYY-MM-DD') as date_applied, to_char(follow_up_date, 'YYYY-MM-DD') as follow_up_date FROM applications ORDER BY date_applied DESC, created_at DESC`);
  const today = getToday();


  return (
      <div>
          {result.rows.length === 0 ?  <p>No applications yet</p> :
            <ul>

              {result.rows.map((data) => {
              const isOverdue =   data.follow_up_date && data.follow_up_date < today && data.status !== 'offer' && data.status !== 'rejected';
              
              return (
              <li key={data.id} className={isOverdue  ? 'overdue' : '' }>
                {isOverdue && <strong>Overdue </strong>}
                {data.company}, {data.role_title}, <StatusSelect id={data.id} status={data.status} />, {data.date_applied}, {data.follow_up_date ?? '-'}
                <DeleteButton id={data.id}/>
                <Link href={`/applications/${data.id}/edit`}>Edit</Link>
              </li> 
              )
                })}

            </ul>
          }

        <ApplicationForm />

      </div>
  );
}