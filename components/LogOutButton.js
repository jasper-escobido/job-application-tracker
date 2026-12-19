'use client';

import { useRouter } from "next/navigation";

export default function LogOutButton() {

  const router = useRouter();


  async function handleLogout() {
    try{            

        const response = await fetch(`/api/auth/logout`, {  
        method: 'POST',                                
        });

   
        if (!response.ok) {
            alert('Could not Log out. Please try again.')
            return;
        }
        
        router.push('/login');
        router.refresh();

    } catch (err) {
       alert('Server not Responding.')
    }
  }

  return (
    <button type="button" onClick={handleLogout}>
      Log out
    </button>
  );
}