// Centralized API client with Better Auth handling
// We'll fetch the session token directly from cookies for API calls
import { authClient } from './auth-client'; // Named import

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://127.0.0.1:8002';

interface ApiResponse<T> {
  data?: T;
  error?: string;
  status: number;
}

// Generic API request function with Better Auth integration
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  // Get session token from auth client
  let token: string | null = null;
  let userId: string | undefined;
  
  try {
    // Get session from auth client to extract token and user ID
    const sessionData = await authClient.getSession();
    if (sessionData.data?.user?.id) {
      userId = sessionData.data.user.id;
      // The session getter should ensure token is exchanged if needed
      token = sessionData.data.accessToken;
    }
  } catch (error) {
    console.error('Error getting session:', error);
  }

  // If we still don't have a token, try to exchange explicitly
  if (!token) {
    token = await authClient.exchangeToken();
  }

  const config: RequestInit = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      // Pass the token in the Authorization header as expected by the backend
      ...(token && { 'Authorization': `Bearer ${token}` }),
      ...options.headers,
    },
    // Add timeout and other fetch options
    signal: AbortSignal.timeout(10000), // 10 second timeout
  };

  // Construct the full URL with the user ID from the session
  const url = `${API_BASE_URL}${endpoint}`;
  
  try {
    const response = await fetch(url, config);

    if (!response.ok) {
      // Handle different error statuses appropriately
      if (response.status === 401) {
        // Redirect to login if unauthorized
        if (typeof window !== 'undefined') {
          window.location.href = '/login';
        }
      }

      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return { data, status: response.status };
  } catch (error: any) {
    console.error(`API request failed for ${endpoint}:`, error);

    // Handle different types of errors
    if (error.name === 'AbortError') {
      return {
        error: 'Request timed out. Please try again.',
        status: 408
      };
    } else if (error.name === 'TypeError' && error.message.includes('fetch')) {
      return {
        error: 'Network error. Please check your connection and try again.',
        status: 0
      };
    }

    return {
      error: error.message || 'Network error occurred',
      status: error.status || 500
    };
  }
}

// Task-related API functions
export const taskApi = {
  // Get all tasks for a user
  getTasks: async (userId: string): Promise<ApiResponse<any[]>> => {
    return apiRequest(`/api/${userId}/tasks`);
  },

  // Create a new task
  createTask: async (userId: string, taskData: { title: string; description?: string; completed?: boolean }): Promise<ApiResponse<any>> => {
    return apiRequest(`/api/${userId}/tasks`, {
      method: 'POST',
      body: JSON.stringify(taskData),
    });
  },

  // Update a task
  updateTask: async (userId: string, taskId: string, taskData: { title?: string; description?: string; completed?: boolean }): Promise<ApiResponse<any>> => {
    return apiRequest(`/api/${userId}/tasks/${taskId}`, {
      method: 'PUT',
      body: JSON.stringify(taskData),
    });
  },

  // Get a specific task by ID
  getTaskById: async (userId: string, taskId: string): Promise<ApiResponse<any>> => {
    return apiRequest(`/api/${userId}/tasks/${taskId}`);
  },

  // Delete a task
  deleteTask: async (userId: string, taskId: string): Promise<ApiResponse<void>> => {
    return apiRequest(`/api/${userId}/tasks/${taskId}`, {
      method: 'DELETE',
    });
  },

  // Toggle task completion status
  toggleTaskCompletion: async (userId: string, taskId: string): Promise<ApiResponse<any>> => {
    return apiRequest(`/api/${userId}/tasks/${taskId}/complete`, {
      method: 'PATCH',
    });
  },
};

export default { taskApi };