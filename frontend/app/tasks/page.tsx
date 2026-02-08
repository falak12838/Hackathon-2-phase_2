'use client';

import { useAuthClient } from '../../components/auth/ClientProviderWrapper';
import ProtectedLayout from '../../components/layout/ProtectedLayout';
import TaskList from '../../components/tasks/TaskList';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function TasksPage() {
  const authClient = useAuthClient();
  const [session, setSession] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    const fetchSession = async () => {
      try {
        const sessionData = await authClient.getSession();
        setSession(sessionData.data);
        setIsAuthorized(!!sessionData.data?.user);
      } catch (error) {
        console.error('Error fetching session:', error);
        setIsAuthorized(false);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSession();
  }, [authClient]);

  if (isLoading) {
    return (
      <ProtectedLayout>
        <div className="container mx-auto py-8">
          <p>Loading...</p>
        </div>
      </ProtectedLayout>
    );
  }

  if (!isAuthorized) {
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
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Your Tasks</h1>
          <Link
            href="/tasks/new"
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
          >
            Create New Task
          </Link>
        </div>

        <TaskList />
      </div>
    </ProtectedLayout>
  )
}