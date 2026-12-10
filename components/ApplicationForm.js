'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

const emptyForm = { 
      company: '',
      role_title: '',
      status: 'applied',
      date_applied: '',
      follow_up_date: '',
      job_link: '',
      job_description: '',
      notes: '',
    };


function getToday() {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Manila' });
}

export default function ApplicationForm({ application }) {
  const [form, setForm] = useState(application ? {
      company: application.company,
      role_title: application.role_title,
      status: application.status,
      date_applied: application.date_applied,
      follow_up_date: application.follow_up_date ?? '',
      job_link: application.job_link ?? '',
      job_description: application.job_description ?? '',
      notes: application.notes ?? '',
  } : emptyForm);

  const [error, setError] = useState('');
  const router = useRouter();
  const method = application ? 'PUT' : 'POST';
  const url = application ? `/api/applications/${application.id}` : '/api/applications'

  useEffect(() => {
      if (application) {
        return;
      }
     setForm(prev => ({ ...prev, date_applied: getToday() }));
  }, []);


  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      const response = await fetch(url , {method: method, headers: {'Content-Type': 'application/json',}, body: JSON.stringify(form)})
      const data = await response.json();

      if (!response.ok) {
        setError(data.error);
        return;
      }

      if (application) {
        router.push('/');
        return;
      }

      router.refresh();
      setForm({ ...emptyForm, date_applied: getToday() });
    } catch (err) {
      setError('Something went wrong. Please try again.');
      console.log(err);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Company
        <input name="company" value={form.company} onChange={handleChange} />
      </label>

      <label>
        Role title
        <input name="role_title" value={form.role_title} onChange={handleChange} />
      </label>

      <label>
        Status
        <select name="status" value={form.status} onChange={handleChange}>
          <option value="applied">Applied</option>
          <option value="interview">Interview</option>
          <option value="offer">Offer</option>
          <option value="rejected">Rejected</option>
        </select>
      </label>

      <label>
        Date applied
        <input type="date" name="date_applied" value={form.date_applied} onChange={handleChange} />
      </label>

      <label>
        Follow-up date
        <input type="date" name="follow_up_date" value={form.follow_up_date} onChange={handleChange} />
      </label>

      <label>
        Job link
        <input name="job_link" value={form.job_link} onChange={handleChange} />
      </label>

      <label>
        Job description
        <textarea name="job_description" value={form.job_description} onChange={handleChange} />
      </label>

      <label>
        Notes
        <textarea name="notes" value={form.notes} onChange={handleChange} />
      </label>

      {error && <p>{error}</p>}
      <button type="submit">{application ? 'Saved Changes' : 'Add Application'}</button>
    </form>
  );
}