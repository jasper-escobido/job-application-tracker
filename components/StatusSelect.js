'use client';

import { useRouter } from "next/navigation";
import { STATUSES } from "@/lib/statuses";

export default function StatusSelect({ id, status }) {

  const router = useRouter();


  async function handleChange(e) {
    try{
        const newStatus = e.target.value;               // what was just picked

        const response = await fetch(`/api/applications/${id}`, {  // the URL
        method: 'PATCH',                              // -X
        headers: { 'Content-Type': 'application/json' },  // -H
        body: JSON.stringify({ status: newStatus }),  // -d
        });

        // 2. if the response isn't ok, alert and stop
        if (!response.ok) {
            alert('Could not update status. Please try again.')
            return;
        }
        // 3. refresh the page data
        router.refresh();

    } catch (err) {
       alert('Server not Responding.')
    }
  }

  return (
    <select value={status} onChange={handleChange} aria-label="Status">
         {STATUSES.map((s) => (
        <option key={s} value={s}>{s}</option>
      ))}
    </select>
  );
}