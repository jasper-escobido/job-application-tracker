import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/session';
import AuthForm from '@/components/AuthForm';

export const dynamic = 'force-dynamic';

export default async function SignUpPage() {
  const user = await getCurrentUser();
  if (user) redirect('/');

  return <AuthForm mode="signup" />;
}