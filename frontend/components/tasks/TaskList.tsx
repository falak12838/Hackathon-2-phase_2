'use client'

import { useEffect, useState } from 'react'
import { useAuthClient } from '../auth/ClientProviderWrapper'
import { taskApi } from '../../lib/api'
import TaskItem from './TaskItem'
import LoadingSpinner from '../ui/LoadingSpinner'
import ErrorMessage from '../ui/ErrorMessage'

interface Task {
  id: string
  userId: string
  title: string
  description: string
  completed: boolean
  createdAt: string
  updatedAt: string
}

export default function TaskList() {
  const authClient = useAuthClient()
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [session, setSession] = useState<any>(null)

  useEffect(() => {
    const fetchSession = async () => {
      try {
        const sessionData = await authClient.getSession()
        setSession(sessionData.data)
        if (sessionData.data?.user?.id) {
          // Use the BetterAuth user ID to fetch tasks
          fetchTasks(sessionData.data.user.id)
        }
      } catch (error) {
        console.error('Error fetching session:', error)
        setLoading(false)
      }
    }

    fetchSession()
  }, [authClient])

  const fetchTasks = async (userId: string) => {
    if (!userId) return

    setLoading(true)
    setError(null)

    try {
      const response = await taskApi.getTasks(userId)

      if (response.error) {
        setError(response.error)
      } else if (response.data) {
        setTasks(response.data)
      }
    } catch (err) {
      setError('Failed to fetch tasks')
      console.error('Error fetching tasks:', err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <LoadingSpinner />
  }

  if (error) {
    return <ErrorMessage message={`Error: ${error}`} />
  }

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Your Tasks</h2>
      {tasks.length === 0 ? (
        <p className="text-gray-500">No tasks yet. Create your first task!</p>
      ) : (
        <ul className="space-y-2">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onTaskUpdate={() => {
                if (session?.user.id) {
                  fetchTasks(session.user.id)
                }
              }} // Refresh tasks after update
            />
          ))}
        </ul>
      )}
    </div>
  )
}