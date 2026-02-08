'use client';

import { useEffect, useState } from 'react';
import { taskApi } from '../../../lib/api';
import ProtectedLayout from '../../../components/layout/ProtectedLayout';
import Link from 'next/link';
import { useAuthClient } from '../../../components/auth/ClientProviderWrapper';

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

export default function ViewTaskPage({ params }: TaskParams) {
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

  if (!taskData) {
    return (
      <ProtectedLayout>
        <div className="container mx-auto py-8">
          <p>Task not found.</p>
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

        <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow">
          <div className="flex justify-between items-start mb-4">
            <h1 className="text-2xl font-bold">{taskData.title}</h1>
            <span className={`px-3 py-1 rounded-full text-sm ${
              taskData.completed 
                ? 'bg-green-100 text-green-800' 
                : 'bg-yellow-100 text-yellow-800'
            }`}>
              {taskData.completed ? 'Completed' : 'Pending'}
            </span>
          </div>

          {taskData.description && (
            <div className="mb-6">
              <h2 className="text-lg font-semibold mb-2">Description</h2>
              <p className="text-gray-700">{taskData.description}</p>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <h3 className="text-sm font-medium text-gray-500">Created</h3>
              <p className="text-gray-900">{new Date(taskData.createdAt).toLocaleString()}</p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-500">Updated</h3>
              <p className="text-gray-900">{new Date(taskData.updatedAt).toLocaleString()}</p>
            </div>
          </div>

          <div className="flex space-x-4">
            <Link
              href={`/tasks/${params.id}/edit`}
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
            >
              Edit Task
            </Link>
            
            <button
              onClick={async () => {
                if (confirm('Are you sure you want to delete this task?')) {
                  const response = await taskApi.deleteTask(session.user.id, params.id);
                  
                  if (response.error) {
                    setError(response.error);
                  } else {
                    // Redirect to tasks list after successful deletion
                    window.location.href = '/tasks';
                  }
                }
              }}
              className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700"
            >
              Delete Task
            </button>
          </div>
        </div>
      </div>
    </ProtectedLayout>
  )
}