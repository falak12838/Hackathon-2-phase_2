'use client'

import { useState, useEffect } from 'react'
import { useAuthClient } from '../auth/ClientProviderWrapper'
import { taskApi } from '../../lib/api'
import { useRouter } from 'next/navigation'
import ErrorMessage from '../ui/ErrorMessage'

interface TaskFormData {
  title: string
  description: string
  completed: boolean
}

interface TaskFormProps {
  initialData?: TaskFormData
  taskId?: string
  isEditing?: boolean
}

export default function TaskForm({ initialData, taskId, isEditing = false }: TaskFormProps) {
  const authClient = useAuthClient()
  const router = useRouter()
  const [formData, setFormData] = useState<TaskFormData>({
    title: initialData?.title || '',
    description: initialData?.description || '',
    completed: initialData?.completed || false,
  })
  const [errors, setErrors] = useState<{ title?: string; description?: string }>({})
  const [submitting, setSubmitting] = useState(false)
  const [apiError, setApiError] = useState<string | null>(null)
  const [session, setSession] = useState<any>(null)

  useEffect(() => {
    const fetchSession = async () => {
      try {
        const sessionData = await authClient.getSession();
        setSession(sessionData.data);
      } catch (error) {
        console.error('Error fetching session:', error);
      }
    };

    fetchSession();
  }, [authClient]);

  const validateForm = () => {
    const newErrors: { title?: string; description?: string } = {}

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required'
    } else if (formData.title.length > 100) {
      newErrors.title = 'Title must be less than 100 characters'
    }

    if (formData.description && formData.description.length > 1000) {
      newErrors.description = 'Description must be less than 1000 characters'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm() || !session?.user.id) {
      return
    }

    setSubmitting(true)
    setApiError(null)

    try {
      if (isEditing && taskId) {
        // Update existing task
        const response = await taskApi.updateTask(
          session.user.id,
          taskId,
          {
            title: formData.title,
            description: formData.description,
            completed: formData.completed
          }
        )

        if (response.error) {
          setApiError(response.error)
        } else {
          router.push('/tasks') // Redirect to tasks list after successful update
          router.refresh()
        }
      } else {
        // Create new task
        const response = await taskApi.createTask(
          session.user.id,
          {
            title: formData.title,
            description: formData.description,
            completed: formData.completed
          }
        )

        if (response.error) {
          setApiError(response.error)
        } else {
          router.push('/tasks') // Redirect to tasks list after successful creation
          router.refresh()
        }
      }
    } catch (error: any) {
      setApiError(error.message || 'An error occurred while saving the task')
    } finally {
      setSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value

    setFormData(prev => ({
      ...prev,
      [name]: val
    }))

    // Clear error when user starts typing
    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined
      }))
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {apiError && <ErrorMessage message={apiError} />}

      <div>
        <label htmlFor="title" className="block text-sm font-medium mb-1">
          Title *
        </label>
        <input
          id="title"
          name="title"
          type="text"
          value={formData.title}
          onChange={handleChange}
          className={`w-full px-3 py-2 border rounded-md ${
            errors.title ? 'border-red-500' : 'border-gray-300'
          }`}
          disabled={submitting}
        />
        {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title}</p>}
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium mb-1">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={3}
          className={`w-full px-3 py-2 border rounded-md ${
            errors.description ? 'border-red-500' : 'border-gray-300'
          }`}
          disabled={submitting}
        />
        {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description}</p>}
      </div>

      <div className="flex items-center">
        <input
          id="completed"
          name="completed"
          type="checkbox"
          checked={formData.completed}
          onChange={handleChange}
          className="h-4 w-4 text-blue-600 rounded"
          disabled={submitting}
        />
        <label htmlFor="completed" className="ml-2 block text-sm">
          Completed
        </label>
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50"
        disabled={submitting}
      >
        {submitting ? (isEditing ? 'Updating...' : 'Creating...') : (isEditing ? 'Update Task' : 'Create Task')}
      </button>
    </form>
  )
}