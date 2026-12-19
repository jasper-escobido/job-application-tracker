import pool from "@/lib/db";
import bcrypt from "bcryptjs";
import { createSession } from "@/lib/session";

export async function POST(request) {

    let data;
   
    try {
        data = await request.json();
    } catch {
        return Response.json({ error: 'Invalid JSON' }, { status: 400 });
    }

    if (!data || typeof data !== 'object') { 
        return Response.json({error: 'Invalid data type'}, {status: 400});
    }

    if (typeof data.email !== 'string' || typeof data.password !== 'string') {
        return Response.json({error: 'Wrong data type for the user'}, {status: 400 });
    }

    const email = data.email.trim().toLowerCase()
    const password = data.password

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return Response.json({error: 'Email format is invalid'}, {status: 400 });
    }

    if (password.length < 8 || password.length > 72) {
        return Response.json({error: 'Password must have 8 to 72 characters'}, {status: 400 })
    }

    const passwordHash = await bcrypt.hash(password, 10);

    try {
        const result = await pool.query(
            'INSERT INTO users (email, password_hash) VALUES ($1, $2) RETURNING id',
            [email, passwordHash]
        );

        await createSession(result.rows[0].id);

        return Response.json({ id: result.rows[0].id }, { status: 201 });
        } catch (err) {
            if (err.code === '23505') {
                return Response.json({ error: 'That email is already registered' }, { status: 409 });
        }
         throw err;
    }
    
}