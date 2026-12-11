import pool from '@/lib/db';

const STATUSES = ['applied', 'interview', 'offer', 'rejected'];

function isValidDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;

  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

export async function PUT(request, { params }) {
  const { id } = await params;
  const data = await request.json();

 
  const numericId = Number(id);


 if (!Number.isInteger(numericId)) {
    return Response.json({error: 'wrong id format'}, {status: 400});
  }

 
 if (!data.company?.trim()) {
        return Response.json({error: 'Company name is missing'}, {status: 400});
    }

 if (!data.role_title?.trim()) {
        return Response.json({error: 'role title is missing'}, {status: 400});
    }

 if (!STATUSES.includes(data.status)) {
        return Response.json({error: "The status is invalid"}, {status: 400});
    }

 const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Manila' });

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
    `UPDATE applications
    SET company = $1, role_title = $2, status = $3, date_applied = $4, follow_up_date = $5, job_link = $6, job_description = $7, notes = $8 WHERE id = $9`,
    [data.company.trim(), data.role_title.trim(), data.status, data.date_applied, data.follow_up_date || null, data.job_link || null, data.job_description || null, data.notes || null, numericId]
  )

  
  if (result.rowCount === 0) {
    return Response.json({error: 'Application not found.'}, {status: 404});
  }


  return Response.json({id: numericId}, {status: 200})
}

export async function PATCH(request, { params }) {
  
  const { id } = await params;
  const data = await request.json();


  const numericId = Number(id);

   if (!Number.isInteger(numericId)) {
    return Response.json({error: 'wrong id format'}, {status: 400});
  }

 
  if (!STATUSES.includes(data.status)) {
        return Response.json({error: "The status is invalid"}, {status: 400});
    }


  const result = await pool.query(
    `UPDATE applications
    SET  status = $1 WHERE id = $2`,
    [data.status, numericId]
  )

 
  if (result.rowCount === 0) {
    return Response.json({error: 'Application not found.'}, {status: 404});
  }
 
   return Response.json({id: numericId}, {status: 200})
  
}