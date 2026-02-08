'use client'

import Link from 'next/link'

export default function Navigation() {
  // For now, we'll simplify this component to avoid import errors
  // We'll implement the session logic once the auth module is working

  const handleLogout = async () => {
    // Logout logic will be implemented later
    localStorage.clear();
    window.location.href = '/login';
  }

  // For now, we'll render a basic navigation that doesn't rely on auth
  return (
    <nav className="bg-gray-800 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex space-x-4">
          <Link href="/" className="hover:text-gray-300">Home</Link>
          <Link href="/login" className="hover:text-gray-300">Login</Link>
          <Link href="/signup" className="hover:text-gray-300">Sign Up</Link>
          <Link href="/dashboard" className="hover:text-gray-300">Dashboard</Link>
          <Link href="/tasks" className="hover:text-gray-300">Tasks</Link>
        </div>
        <button
          onClick={handleLogout}
          className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>
    </nav>
  )
}