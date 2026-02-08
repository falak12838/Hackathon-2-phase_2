'use client'

import { useState, useEffect } from 'react'
import { useAuthClient } from '../auth/ClientProviderWrapper'
import { taskApi } from '../../lib/api'
import { useRouter } from 'next/navigation'

interface Task {
  id: string
  userId: string
  title: string
  description: string
  completed: boolean
  createdAt: string
  updatedAt: string
}

interface TaskItemProps {
  task: Task
  onTaskUpdate: () => void
}

export default function TaskItem({ task, onTaskUpdate }: TaskItemProps) {
  const authClient = useAuthClient()
  const router = useRouter()
  const [isDeleting, setIsDeleting] = useState(false)
  const [isUpdating, setIsUpdating] = useState(false)
  const [session, setSession] = useState<any>(null)

  useEffect(() => {
    const fetchSession = async () => {
      try {
        const sessionData = await authClient.getSession()
        setSession(sessionData.data)
      } catch (error) {
        console.error('Error fetching session:', error)
      }
    }

    fetchSession()
  }, [authClient])

  const handleToggleCompletion = async () => {
    if (!session?.user.id) return

    setIsUpdating(true)

    try {
      await taskApi.toggleTaskCompletion(session.user.id, task.id)
      onTaskUpdate() // Refresh the task list
    } catch (error) {
      console.error('Error toggling task completion:', error)
    } finally {
      setIsUpdating(false)
    }
  }

  const handleDelete = async () => {
    if (!session?.user.id) return

    if (!window.confirm('Are you sure you want to delete this task?')) {
      return
    }

    setIsDeleting(true)

    try {
      await taskApi.deleteTask(session.user.id, task.id)
      onTaskUpdate() // Refresh the task list
    } catch (error) {
      console.error('Error deleting task:', error)
    } finally {
      setIsDeleting(false)
    }
  }

  const handleEdit = () => {
    router.push(`/tasks/${task.id}/edit`)
  }

  return (
    <li className="border rounded-lg p-4 flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={handleToggleCompletion}
            disabled={isUpdating}
            className="h-4 w-4 text-blue-600 rounded"
          />
          <span
            className={`ml-3 ${task.completed ? 'line-through text-gray-500' : 'text-gray-800'}`}
          >
            {task.title}
          </span>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={handleEdit}
            className="text-blue-600 hover:text-blue-800"
            disabled={isUpdating || isDeleting}
          >
            Edit
          </button>
          <button
            onClick={handleDelete}
            className="text-red-600 hover:text-red-800"
            disabled={isDeleting || isUpdating}
          >
            {isDeleting ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>
      {task.description && (
        <p className="text-gray-600 ml-7 text-sm">{task.description}</p>
      )}
      <div className="text-xs text-gray-500 ml-7">
        Created: {new Date(task.createdAt).toLocaleDateString()}
      </div>
    </li>
  )
}