import { UserProfile } from '@clerk/nextjs';
import { auth, currentUser } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';

export default async function ProfilePage() {
  const { userId } = auth();
  const isAuth = !!userId;

  const user = await currentUser();

  if (!isAuth) {
    redirect('/');
  }

  return (
    <div className='flex flex-col gap-4 mx-auto mt-8'>
      <h1 className='text-3xl'>Profile</h1>
      <h2 className='text-xl'>{user?.username}</h2>
      <UserProfile />
    </div>
  );
}
