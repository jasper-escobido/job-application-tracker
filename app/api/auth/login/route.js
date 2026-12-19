import pool from "@/lib/db";
import bcrypt from "bcryptjs";
import { createSession } from "@/lib/session";

const DUMMY_HASH = bcrypt.hashSync('dummy-password', 10);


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

    const email = data.email.trim().toLowerCase();
    const password = data.password;

    const result = await pool.query(`SELECT id, email, password_hash FROM users WHERE email = $1`, 
        [email]
    );

    const user = result.rows[0];

    const hashToCheck = user ? user.password_hash : DUMMY_HASH;
    const passwordOk = await bcrypt.compare(password, hashToCheck);

    if (!user || !passwordOk) {
        return Response.json({ error: 'Email or password is incorrect' }, { status: 401 });
    }

    await createSession(user.id)

    return Response.json({id: user.id, email: user.email}, {status: 200});

}