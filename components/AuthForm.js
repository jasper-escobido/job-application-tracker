'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

const emptyForm = {
    email: '',
    password: '',
};

export default function AuthForm({ mode }) {
    const [form, setForm] = useState(emptyForm);
    const [error, setError] = useState('');
    const router = useRouter();
    const url = `/api/auth/${mode}`;
    
    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setError('');

        try {
              const response = await fetch(url , {method: 'POST', headers: {'Content-Type': 'application/json',}, body: JSON.stringify(form)})
              const data = await response.json();
        
              if (!response.ok) {
                setError(data.error);
                return;
              }
              router.push('/');
              router.refresh();
            } catch (err) {
              setError('Something went wrong. Please try again.');
              console.log(err);
            }
    }

    return (
        <form onSubmit={handleSubmit}>
            <h1>{mode === 'signup' ? 'Create an account' : 'Log in' }</h1>
            <label>
                Email
                <input name='email' autoComplete='email' value={form.email} onChange={handleChange} />
            </label>

             <label>
                Password
                <input type='password' autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} name='password' value={form.password} onChange={handleChange} />
            </label>

            {error && <p>{error}</p>}
               <button type="submit"> {mode === 'signup' ? 'Sign Up' : 'Log In'}</button>
        </form>
    );

}