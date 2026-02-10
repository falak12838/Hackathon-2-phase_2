'use client';

import { createContext, useContext, ReactNode, useEffect, useState } from 'react';
import { authClient } from '../../../lib/auth-client';

// Create context for the auth client
const AuthClientContext = createContext<any>(null);

interface ClientProviderWrapperProps {
  children: ReactNode;
}

export default function ClientProviderWrapper({ children }: ClientProviderWrapperProps) {
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    // Initialize auth client if needed
    setInitialized(true);
  }, []);

  if (!initialized) {
    return <div>Loading...</div>; // Or a proper loading component
  }

  return (
    <AuthClientContext.Provider value={authClient}>
      {children}
    </AuthClientContext.Provider>
  );
}

// Custom hook to access the auth client
export function useAuthClient() {
  const context = useContext(AuthClientContext);
  if (!context) {
    throw new Error('useAuthClient must be used within a ClientProviderWrapper');
  }
  return context;
}