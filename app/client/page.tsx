'use client';

import { useAuth, useUser } from '@clerk/nextjs';

export default function ClientPage() {
  const { isLoaded, isSignedIn, userId, sessionId, getToken } = useAuth();
  const { user } = useUser();

  if (!isLoaded) {
    return <div>Loading...</div>;
  }

  if (!isSignedIn) {
    // You could also add a redirect to the sign-in page here
    return <div className='mt-8'>Sign in to view this page</div>;
  }

  return (
    <div className='mt-8'>
      Hello, {user?.username}! Your current active session is {sessionId}.
    </div>
  );
}
