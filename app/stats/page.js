import pool from "@/lib/db";
import { getToday } from "@/lib/date";
import { STATUSES } from "@/lib/statuses";
import Link from "next/link";

export const dynamic = 'force-dynamic';

export default async function StatsPage() { 

    const totalResult = await pool.query(`SELECT COUNT(*)::int as total FROM applications`); 
    const followUpDateResult = await pool.query(`SELECT  COUNT(follow_up_date)::int as total FROM applications`);
    const overdueResult = await pool.query(`SELECT  COUNT(*)::int as total FROM applications WHERE follow_up_date < $1 AND status NOT IN ('offer', 'rejected')`, [getToday()]);
    const statusResult = await pool.query(`SELECT status, COUNT(*)::int as total FROM applications GROUP BY status`);

    return (
        <div>
            <p>Total Applications: {totalResult.rows[0].total}</p>
            <p>Total Applications with follow-up-dates: {followUpDateResult.rows[0].total}</p>
            <p>Total Applications that is overdue: {overdueResult.rows[0].total}</p>

            {STATUSES.map((s) => {
            const match = statusResult.rows.find((row) => row.status === s )
            return <p key={s}> {s}: {match?.total ?? '0'}</p>;
            })}

            <Link href="/">Back to applications</Link>
        </div>
    )
}