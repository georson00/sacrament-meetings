import type { Metadata } from 'next';
import LoginForm from '@/components/LoginForm';

export const metadata: Metadata = {
  title: 'Bishopric Login',
  description:
    'Sign in to manage Lynbrook Ward sacrament meeting programs.',
};

export default function LoginPage() {
  return (
    <main className="flex justify-center px-4 py-16">
      <div className="w-full max-w-md rounded-lg border
                      border-gray-200 bg-white p-8 shadow-sm">

        <h1 className="text-2xl font-bold text-gray-900">
          Bishopric Login
        </h1>

        <p className="mb-6 mt-2 text-sm text-gray-600">
          Sign in to manage sacrament meeting programs.
        </p>

        <LoginForm />
      </div>
    </main>
  );
}