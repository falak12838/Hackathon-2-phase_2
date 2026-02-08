'use client'

import { useState } from 'react'
import { useAuthClient } from '../auth/ClientProviderWrapper'
import { useRouter } from 'next/navigation'
import ErrorMessage from '../ui/ErrorMessage'

export default function LoginForm() {
  const authClient = useAuthClient();
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<{ email?: string; password?: string; general?: string }>({})
  const [submitting, setSubmitting] = useState(false)
  const router = useRouter()

  const validateForm = () => {
    const newErrors: { email?: string; password?: string; general?: string } = {}

    if (!email) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email is invalid'
    }

    if (!password) {
      newErrors.password = 'Password is required'
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setSubmitting(true)
    setErrors({})

    try {
      const response = await authClient.signIn.email({
        email,
        password,
      })

      if (response?.error) {
        setErrors({ general: response.error.message || 'Login failed' })
      } else {
        // Redirect to dashboard on successful login
        router.push('/dashboard')
        router.refresh()
      }
    } catch (error: any) {
      setErrors({ general: error.message || 'An error occurred during login' })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {errors.general && <ErrorMessage message={errors.general} />}

      <div>
        <label htmlFor="email" className="block text-sm font-medium mb-1">
          Email
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={`w-full px-3 py-2 border rounded-md ${
            errors.email ? 'border-red-500' : 'border-gray-300'
          }`}
          disabled={submitting}
        />
        {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-medium mb-1">
          Password
        </label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={`w-full px-3 py-2 border rounded-md ${
            errors.password ? 'border-red-500' : 'border-gray-300'
          }`}
          disabled={submitting}
        />
        {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password}</p>}
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50"
        disabled={submitting}
      >
        {submitting ? 'Logging in...' : 'Login'}
      </button>
    </form>
  )
}