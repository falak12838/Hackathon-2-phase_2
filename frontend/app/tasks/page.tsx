// app/tasks/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useAuthClient } from '../components/auth/ClientProviderWrapper';
import { useRouter } from 'next/navigation';
import TaskList from '../../components/tasks/TaskList';

export default function TasksPage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const authClient = useAuthClient();
  const router = useRouter();

  useEffect(() => {
    const checkSession = async () => {
      try {
        const session = await authClient.getSession();
        if (!session.data) {
          router.push('/login');
        } else {
          setUser(session.data.user);
        }
      } catch (error) {
        console.error('Error checking session:', error);
        router.push('/login');
      } finally {
        setLoading(false);
      }
    };

    checkSession();
  }, [authClient, router]);

  if (loading) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>;
  }

  if (!user) {
    return null; // Redirect is happening in useEffect
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">My Tasks</h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-700">Welcome, {user.name || user.email}</span>
            <button
              onClick={() => authClient.signOut().then(() => router.push('/login'))}
              className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main>
        <TaskList userId={user.id} />
      </main>
    </div>
  );
}