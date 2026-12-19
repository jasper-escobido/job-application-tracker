import pool from '@/lib/db';
import ApplicationForm from '@/components/ApplicationForm';
import DeleteButton from '@/components/DeleteButton';
import StatusSelect from '@/components/StatusSelect';
import LogOutButton from '@/components/LogOutButton';
import Link from 'next/link';
import { getToday } from '@/lib/date';
import { STATUSES } from '@/lib/statuses';
import { getCurrentUser } from '@/lib/session';
import { redirect } from 'next/navigation';

export const dynamic = 'force-dynamic';

const SORTS = {
  newest: 'date_applied DESC, created_at DESC',
  oldest: 'date_applied ASC, created_at ASC',
  followup: 'follow_up_date ASC NULLS LAST, created_at DESC',
};

export default async function Home({ searchParams }) {
  const user = await getCurrentUser();
  if (!user) redirect('/login');
  const params = await searchParams;
  const resultStatus = STATUSES.includes(params.status) ? params.status : null;
  const resultSort = Object.hasOwn(SORTS, params.sort) ? params.sort : 'newest';

  function buildHref(status, sort, overdue) {
    const q = new URLSearchParams();
    if (status) q.set('status', status);
    if (sort !== 'newest') q.set('sort', sort); 
    if (overdue) q.set('overdue', '1');
    const qs = q.toString();
    return qs ? `/?${qs}` : '/';
  }

  let sql = `SELECT id, company, role_title, status, to_char(date_applied, 'YYYY-MM-DD') as date_applied, to_char(follow_up_date, 'YYYY-MM-DD') as follow_up_date FROM applications`;   // START (copy yours, but stop before ORDER BY)
  const conditions = [];
  const values = [];                          
  const resultOverdue = params.overdue === '1';
  const today = getToday();
  values.push(user.id);
  conditions.push(`user_id = $${values.length}`);

  
  if (resultStatus) {
    values.push(resultStatus);
    conditions.push(`status = $${values.length}`);
  }

   if (resultOverdue) {
    values.push(today);
    conditions.push(`follow_up_date < $${values.length}`);
    conditions.push(`status NOT IN ('offer', 'rejected')`);
  }


  if (conditions.length > 0) {
    sql += ` WHERE ${conditions.join(' AND ')}`;
  }
 
  sql +=  ` ORDER BY ${SORTS[resultSort]}` ;   
  const result = await pool.query(sql, values);


  return (
      <div>
           <nav>
              <Link href={buildHref(null, resultSort, resultOverdue)}>all</Link>
              {STATUSES.map((s) => (
              <Link key={s} href={buildHref(s, resultSort, resultOverdue)}>{s}</Link>
              ))}
            </nav>

            <nav>
              {Object.keys(SORTS).map((so) =>  (
                <Link key={so} href={buildHref(resultStatus, so, resultOverdue)}>{so}</Link>
              ))}
            </nav>

            <nav> <Link href={buildHref(resultStatus, resultSort, !resultOverdue)}>{resultOverdue ? 'Show All' : 'Overdue Only'}</Link> </nav>
                   
            <nav>
              <Link href="/stats">Stats</Link>
            </nav>
             
            <nav>
              <LogOutButton />
            </nav>
        

            <strong>Filter by:{resultStatus ? resultStatus : ' All'} | Sorted by: {resultSort} | isOverdue: {resultOverdue ? 'Yes' : 'No'}</strong>
          {result.rows.length === 0 ? <p>{resultStatus ? `No ${resultStatus} applications` : 'No applications yet'}</p> :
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