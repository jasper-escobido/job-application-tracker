'use client';

import { deleteApplication } from '@/app/action';

export default function DeleteButton({id}) {
  async function handleDelete() {
    if (!confirm('Delete this application? This cannot be undone.')) {
      return;
    }

    try {
      await deleteApplication(id);
    } catch (err) {
      alert('Could not delete. Please try again.');
    }
  }

  return (
    <button type="button" onClick={handleDelete}>
      Delete
    </button>
  );
}