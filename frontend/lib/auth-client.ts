// lib/auth-client.ts
import { createAuthClient } from 'better-auth/react';

// Create the BetterAuth client
export const betterAuthClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_BETTER_AUTH_URL || 'http://localhost:3000',
  fetchOptions: {
    // Additional fetch options if needed
  }
});

// Create a custom auth client that works with the backend's JWT system
class BackendAuthClient {
  private token: string | null = null;
  private userId: string | null = null;

  constructor() {
    // Initialize from localStorage if available
    if (typeof window !== 'undefined') {
      this.token = localStorage.getItem('backend_auth_token');
      this.userId = localStorage.getItem('backend_user_id');
    }
  }

  // signIn should be an object with methods like BetterAuth
  signIn = {
    email: async (params: { email: string; password: string }) => {
      return this.doSignIn(params.email, params.password);
    }
  };

  private async doSignIn(email: string, password: string) {
    try {
      // First authenticate with BetterAuth
      const betterAuthResult = await betterAuthClient.signIn.email({
        email,
        password,
        redirectTo: '/dashboard'
      });

      if (betterAuthResult.error) {
        return { data: null, error: betterAuthResult.error };
      }

      // Then exchange BetterAuth session for backend JWT token
      if (betterAuthResult.data?.user?.id) {
        // Wait a bit for the session to be established
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // Exchange the session for a backend-compatible token
        const token = await this.exchangeToken();
        
        if (token) {
          return { data: betterAuthResult.data, error: null };
        } else {
          return { data: null, error: { message: 'Failed to exchange token for backend API' } };
        }
      }

      return { data: null, error: { message: 'Authentication failed' } };
    } catch (error) {
      console.error('Sign in error:', error);
      return { data: null, error: { message: 'Sign in failed' } };
    }
  }

  async getSession() {
    try {
      // Get session from BetterAuth
      const sessionResult = await betterAuthClient.getSession();

      if (sessionResult.data?.user?.id) {
        // Ensure we have a backend token for API calls
        let backendToken = this.token;
        if (!backendToken) {
          // If no backend token, try to exchange
          backendToken = await this.exchangeToken();
        }
        
        // Return session data in the format expected by the backend
        return {
          data: {
            user: sessionResult.data.user,
            accessToken: backendToken, // Use the exchanged token for backend API calls
          },
          error: null
        };
      }

      return { data: null, error: { message: 'No active session' } };
    } catch (error) {
      console.error('Get session error:', error);
      return { data: null, error: { message: 'Failed to get session' } };
    }
  }

  signOut = async () => {
    // Sign out from BetterAuth
    await betterAuthClient.signOut();
    
    // Clear backend token
    this.token = null;
    this.userId = null;
    
    if (typeof window !== 'undefined') {
      localStorage.removeItem('backend_auth_token');
      localStorage.removeItem('backend_user_id');
    }
  }

  // Method to get backend-compatible token
  getBackendToken(): string | null {
    return this.token;
  }

  // Method to set backend token
  setBackendToken(token: string, userId: string) {
    this.token = token;
    this.userId = userId;
    
    if (typeof window !== 'undefined') {
      localStorage.setItem('backend_auth_token', token);
      localStorage.setItem('backend_user_id', userId);
    }
  }

  // Method to exchange BetterAuth session for backend JWT token
  async exchangeToken(): Promise<string | null> {
    try {
      // Get BetterAuth session
      const sessionResult = await betterAuthClient.getSession();
      
      if (sessionResult.data?.user?.id) {
        // Make a request to backend to exchange BetterAuth session for JWT token
        const response = await fetch('http://127.0.0.1:8002/auth/exchange', {  // Updated to correct port
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            betterAuthUserId: sessionResult.data.user.id,
            email: sessionResult.data.user.email
          })
        });

        if (response.ok) {
          const data = await response.json();
          if (data.token) {
            this.setBackendToken(data.token, sessionResult.data.user.id);
            return data.token;
          }
        } else {
          console.error('Token exchange failed:', response.status, await response.text());
        }
      }
      return null;
    } catch (error) {
      console.error('Error exchanging token:', error);
      return null;
    }
  }
}

export const authClient = new BackendAuthClient();