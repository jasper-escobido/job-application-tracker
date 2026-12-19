
import pool from "@/lib/db";
import { STATUSES } from "@/lib/statuses";
import { getToday } from "@/lib/date";
import { getCurrentUser } from '@/lib/session';

function isValidDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;

  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

export async function POST(request) {
     const user = await getCurrentUser();

    if (!user) {
        return Response.json({error: 'User is missing'}, {status: 401});
    }

    const data = await request.json();

    if (!data.company?.trim()) {
        return Response.json({error: 'Company name is missing'}, {status: 400});
    }

    if (!data.role_title?.trim()) {
        return Response.json({error: 'role title is missing'}, {status: 400});
    }

    if (!STATUSES.includes(data.status)) {
        return Response.json({error: "The status is invalid"}, {status: 400});
    }

    const today = getToday();
    if (!isValidDate(data.date_applied)){
        return Response.json({error: 'date applied has wrong date format'}, {status: 400});
    }

    if (data.date_applied > today) {
        return Response.json({error: 'date applied is in the future'}, {status: 400});
    }

    if (data.follow_up_date && !isValidDate(data.follow_up_date)) {
        return Response.json({error: "follow up date is invalid"}, {status: 400});
    }

    const result = await pool.query(
        'INSERT INTO applications (company, role_title, status, date_applied, follow_up_date, job_link, job_description, notes, user_id) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING id', 
        [data.company.trim(), data.role_title.trim(), data.status, data.date_applied, data.follow_up_date || null, data.job_link || null, data.job_description || null, data.notes || null, user.id]
    );

    return Response.json({id:result.rows[0].id}, {status: 201});
}
