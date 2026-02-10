'use client';

import { useAuthClient } from '../auth/ClientProviderWrapper';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface ProtectedLayoutProps {
  children: React.ReactNode;
}

export default function ProtectedLayout({ children }: ProtectedLayoutProps) {
  const authClient = useAuthClient();
  const router = useRouter();
  const [session, setSession] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchSession = async () => {
      try {
        const sessionData = await authClient.getSession();
        setSession(sessionData.data);
        
        if (!sessionData.data?.user) {
          // Redirect to login if not authenticated
          router.push('/login');
        }
      } catch (error) {
        console.error('Error fetching session:', error);
        router.push('/login');
      } finally {
        setIsLoading(false);
      }
    };

    fetchSession();
  }, [authClient, router]);

  // Show loading state while checking session
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p>Loading...</p>
      </div>
    );
  }

  // If user is authenticated, render children
  if (session?.user) {
    return <>{children}</>;
  }

  // If not authenticated, return nothing (redirect effect will handle it)
  return null;
}