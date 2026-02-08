'use client';

import { useAuthClient } from '../../../components/auth/ClientProviderWrapper';
import ProtectedLayout from '../../../components/layout/ProtectedLayout';
import TaskForm from '../../../components/tasks/TaskForm';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function NewTaskPage() {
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
        <div className="container mx-auto py-8">
          <p>Loading...</p>
        </div>
      </ProtectedLayout>
    );
  }

  if (!session?.user) {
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
        <div className="mb-6">
          <Link
            href="/tasks"
            className="text-blue-600 hover:text-blue-800"
          >
            ← Back to Tasks
          </Link>
        </div>

        <h1 className="text-2xl font-bold mb-6">Create New Task</h1>

        <div className="max-w-2xl">
          <TaskForm />
        </div>
      </div>
    </ProtectedLayout>
  )
}