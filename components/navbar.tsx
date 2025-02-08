import { UserButton } from '@clerk/nextjs';
import { auth } from '@clerk/nextjs/server';
import Link from 'next/link';

export default function Navbar() {
  const { userId } = auth();
  return (
    <header className='bg-cyan-950 rounded-b-xl'>
      <ul className='flex justify-between items-center py-4 px-6'>
        <li className=''>
          <Link href='/' className='text-2xl font-bold'>
            Home
          </Link>
        </li>
        <li>
          <Link href='/client' className='font-medium'>
            Client Page
          </Link>
        </li>
        <div>
          <nav className='flex items-center gap-4'>
            {!userId ? (
              <>
                <li>
                  <Link
                    href='/sign-in'
                    className='font-medium text-sm text-gray-300 transition hover:text-white'
                  >
                    Sign In
                  </Link>
                </li>
                <Link
                  href='/sign-up'
                  className='font-medium text-sm text-gray-300 transition hover:text-white'
                >
                  Sign Up
                </Link>
              </>
            ) : (
              <>
                <li>
                  <Link
                    href='/profile'
                    className='font-medium  text-gray-300 transition hover:text-white'
                  >
                    Profile
                  </Link>
                </li>
                <li>
                  <UserButton />
                </li>
              </>
            )}
          </nav>
        </div>
      </ul>
    </header>
  );
}
