
import { connection } from 'next/server';
import NavLinks from './NavLinks';
import { auth } from '@/auth';
import { logout } from '@/lib/auth-actions';
import Link from 'next/link';

export default async function Header() {
  await connection();
  const session = await auth();

  const wardName = 'Lynbrook Ward';

  const currentDate = new Date().toLocaleDateString('en-US', {
    timeZone: 'America/New_York',
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <header className="border-b border-gray-200 bg-white shadow-sm">
      <div className="mx-auto max-w-6xl px-4 py-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-2xl font-bold text-gray-900">{wardName}</p>

            <p className="mt-1 text-sm text-gray-600">{currentDate}</p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <NavLinks />

            {session?.user ? (
              <form action={logout}>
                <button
                  type="submit"
                  className="rounded-md bg-gray-800 px-4 py-2
                   text-sm font-medium text-white
                   hover:bg-gray-700"
                >
                  Sign out
                </button>
              </form>
            ) : (
              <Link
                href="/login"
                className="rounded-md bg-blue-700 px-4 py-2
                 text-sm font-medium text-white
                 hover:bg-blue-800"
              >
                Sign in
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
