'use client';

import { useEffect, useState } from 'react';
import { taskApi } from '../../../../lib/api';
import ProtectedLayout from '../../../../components/layout/ProtectedLayout';
import TaskForm from '../../../../components/tasks/TaskForm';
import Link from 'next/link';
import { useAuthClient } from '../../../../components/auth/ClientProviderWrapper';

interface TaskParams {
  params: {
    id: string
  }
}

interface Task {
  id: string;
  userId: string;
  title: string;
  description: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

export default function EditTaskPage({ params }: TaskParams) {
  const authClient = useAuthClient();
  const [session, setSession] = useState<any>(null);
  const [sessionLoading, setSessionLoading] = useState(true);
  const [taskData, setTaskData] = useState<Task | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSession = async () => {
      try {
        const sessionData = await authClient.getSession();
        setSession(sessionData.data);
        setSessionLoading(false);
      } catch (error) {
        console.error('Error fetching session:', error);
        setSession(null);
        setSessionLoading(false);
      }
    };

    fetchSession();
  }, [authClient]);

  useEffect(() => {
    const fetchData = async () => {
      if (session?.user?.id) {
        try {
          // Fetch task data
          const response = await taskApi.getTaskById(session.user.id, params.id);

          if (response.error) {
            setError(response.error);
          } else if (response.data) {
            setTaskData(response.data);
          }
        } catch (error) {
          console.error('Error fetching task:', error);
          setError('Failed to load task');
        } finally {
          setIsLoading(false);
        }
      } else if (session === null) {
        setIsLoading(false);
      }
    };

    if (!sessionLoading && session?.user?.id) {
      fetchData();
    } else if (!sessionLoading && session === null) {
      setIsLoading(false);
    }
  }, [params.id, session, sessionLoading]);

  if (sessionLoading || isLoading) {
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

  if (error) {
    return (
      <ProtectedLayout>
        <div className="container mx-auto py-8">
          <p>Error: {error}</p>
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

        <h1 className="text-2xl font-bold mb-6">Edit Task</h1>

        <div className="max-w-2xl">
          {/* Pass initial data to the form */}
          <TaskForm
            initialData={{
              title: taskData?.title || '',
              description: taskData?.description || '',
              completed: taskData?.completed || false
            }}
            taskId={params.id}
            isEditing={true}
          />
        </div>
      </div>
    </ProtectedLayout>
  )
}