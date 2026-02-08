'use client';

import { useAuthClient } from '../components/auth/ClientProviderWrapper';
import { useEffect, useState } from 'react';
import Navigation from '../components/ui/Navigation';
import Link from 'next/link';

export default function HomePage() {
  const authClient = useAuthClient();
  const [session, setSession] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchSession = async () => {
      try {
        const sessionData = await authClient.getSession();
        setSession(sessionData.data);
      } catch (error) {
        console.error('Error fetching session:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSession();
  }, [authClient]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <main className="container mx-auto py-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl font-bold text-gray-900 mb-6">Todo Application</h1>
            <p className="text-lg text-gray-600 mb-8">
              A simple and effective way to manage your tasks and stay organized.
            </p>
            <p>Loading...</p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <main className="container mx-auto py-8">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">Todo Application</h1>
          <p className="text-lg text-gray-600 mb-8">
            A simple and effective way to manage your tasks and stay organized.
          </p>

          {session?.user ? (
            <div>
              <p className="text-gray-700 mb-6">Welcome back, {session.user.name || session.user.email}!</p>
              <Link
                href="/dashboard"
                className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 inline-block"
              >
                Go to Dashboard
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              <Link
                href="/login"
                className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 inline-block mr-4"
              >
                Login
              </Link>
              <Link
                href="/signup"
                className="bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700 inline-block"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}