'use client'

export function AuthProvider({ children }: { children: React.ReactNode }) {
  // Better Auth doesn't require a provider wrapper
  // Each component initializes its own client instance
  return (
    <>
      {children}
    </>
  )
}