'use client';

import { authClient } from '../../lib/auth-client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createContext, useContext, useMemo } from 'react';

// Create context for the auth client
const AuthClientContext = createContext<any>(null);

// Create a single instance of QueryClient
const queryClient = new QueryClient();

interface ClientProviderWrapperProps {
  children: React.ReactNode;
}

export default function ClientProviderWrapper({ children }: ClientProviderWrapperProps) {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthClientContext.Provider value={authClient}>
        {children}
      </AuthClientContext.Provider>
    </QueryClientProvider>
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