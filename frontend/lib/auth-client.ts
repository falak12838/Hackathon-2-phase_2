import { createAuthClient } from 'better-auth/react';

// Create the BetterAuth client
const betterAuthClient = createAuthClient({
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
      this.token = localStorage.getItem('better-auth-session-token');
      this.userId = localStorage.getItem('backend_user_id');
    }
  }

  // signIn should be an object with methods like BetterAuth
  signIn = {
    email: async (params: { email: string; password: string; callbackURL?: string }) => {
      return this.doSignIn(params.email, params.password);
    }
  };

  private async doSignIn(email: string, password: string) {
    try {
      // Authenticate with BetterAuth
      const betterAuthResult = await betterAuthClient.signIn.email({
        email,
        password,
        callbackURL: '/dashboard'
      });

      if (betterAuthResult.error) {
        return { data: null, error: betterAuthResult.error };
      }

      // Store the BetterAuth session token to use with backend API
      if (betterAuthResult.data?.token) {
        // Store the BetterAuth token to be used with backend API
        this.setBackendToken(betterAuthResult.data.token, betterAuthResult.data.user.id);
      }

      return betterAuthResult;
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
        // Return session data in the format expected by the backend
        return {
          data: {
            user: sessionResult.data.user,
            accessToken: this.token, // This is the BetterAuth token used for backend API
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
      localStorage.removeItem('better-auth-session-token');
      localStorage.removeItem('backend_user_id');
    }
  }

  // Method to set backend token
  setBackendToken(token: string, userId: string) {
    this.token = token;
    this.userId = userId;

    if (typeof window !== 'undefined') {
      localStorage.setItem('better-auth-session-token', token);
      localStorage.setItem('backend_user_id', userId);
    }
  }

  // Method to get BetterAuth session token for backend API
  async getBackendToken(): Promise<string | null> {
    try {
      // Get BetterAuth session
      const sessionResult = await betterAuthClient.getSession();

      if (sessionResult.data?.token) {
        // BetterAuth session tokens are JWTs that can be verified by the backend
        // Store the token for use with backend API
        this.setBackendToken(sessionResult.data.token, sessionResult.data.user.id);
        return sessionResult.data.token;
      }
      return null;
    } catch (error) {
      console.error('Error getting backend token:', error);
      return null;
    }
  }
}

export const authClient = new BackendAuthClient();
export default authClient;