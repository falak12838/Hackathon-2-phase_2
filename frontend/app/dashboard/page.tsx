'use client';

import { useAuthClient } from '../../components/auth/ClientProviderWrapper';
import { useEffect, useState } from 'react';
import ProtectedLayout from '../../components/layout/ProtectedLayout';
import TaskList from '../../components/tasks/TaskList';
import Link from 'next/link';

export default function DashboardPage() {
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
      <ProtectedLayout>
        <div className="flex justify-center items-center h-screen">
          <p>Loading...</p>
        </div>
      </ProtectedLayout>
    );
  }

  if (!session?.user) {
    // If not authenticated, the ProtectedLayout will handle redirect
    return (
      <ProtectedLayout>
        <div className="container mx-auto py-8">
          <p>Access denied. Please log in.</p>
        </div>
      </ProtectedLayout>
    );
  }

  return (
    <ProtectedLayout>
      <div className="container mx-auto py-8">
        <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">Welcome, {session.user.email}</h2>
            <p className="text-gray-600 mb-4">Manage your tasks efficiently with our todo application.</p>
            <Link
              href="/tasks"
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 inline-block"
            >
              View Tasks
            </Link>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">Quick Stats</h2>
            <div className="space-y-2">
              <p>Total Tasks: <span className="font-medium">0</span></p>
              <p>Completed: <span className="font-medium">0</span></p>
              <p>Pending: <span className="font-medium">0</span></p>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-4">Recent Tasks</h2>
          <TaskList />
        </div>
      </div>
    </ProtectedLayout>
  )
}