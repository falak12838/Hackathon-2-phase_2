"use client";

import { useState, useEffect } from "react";
import { jwtDecode } from "jwt-decode";

// Type definitions
export interface Task {
  id: number;
  user_id: string;
  title: string;
  description?: string;
  completed: boolean;
  created_at: string;
  updated_at: string;
}

export interface TaskCreateData {
  title: string;
  description?: string;
}

export interface TaskUpdateData {
  title?: string;
  description?: string;
  completed?: boolean;
}

// API Client Class
class ApiClient {
  private baseUrl: string;
  private authToken: string | null = null;

  constructor() {
    this.baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000";
    
    // Get token from localStorage on initialization
    if (typeof window !== "undefined") {
      this.authToken = localStorage.getItem("better-auth-session-token");
    }
  }

  // Set authentication token
  setAuthToken(token: string | null) {
    this.authToken = token;
    if (token) {
      localStorage.setItem("better-auth-session-token", token);
    } else {
      localStorage.removeItem("better-auth-session-token");
    }
  }

  // Get authentication token
  async getAuthToken(): Promise<string | null> {
    if (!this.authToken && typeof window !== "undefined") {
      // Try to get token from auth client
      const authClient = await import('./auth-client').then(mod => mod.authClient);
      this.authToken = await authClient.getBackendToken();
    }
    return this.authToken;
  }

  // Check if token is expired
  isTokenExpired(token: string): boolean {
    try {
      const decoded: any = jwtDecode(token);
      const currentTime = Date.now() / 1000;
      return decoded.exp < currentTime;
    } catch (error) {
      return true;
    }
  }

  // Get headers with authorization
  async getHeaders(): Promise<Record<string, string>> {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };

    const token = await this.getAuthToken();
    if (token && !this.isTokenExpired(token)) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    return headers;
  }

  // Get current user ID from token
  async getCurrentUserId(): Promise<string | null> {
    const token = await this.getAuthToken();
    if (token && !this.isTokenExpired(token)) {
      try {
        const decoded: any = jwtDecode(token);
        return decoded.userId || decoded.sub || null;
      } catch (error) {
        console.error("Error decoding token:", error);
        return null;
      }
    }
    return null;
  }

  // API Methods
  async getTasks(): Promise<Task[]> {
    const userId = await this.getCurrentUserId();
    if (!userId) {
      throw new Error("User not authenticated");
    }

    const response = await fetch(`${this.baseUrl}/api/${userId}/tasks`, {
      method: "GET",
      headers: await this.getHeaders(),
    });

    if (!response.ok) {
      if (response.status === 401) {
        this.setAuthToken(null);
        throw new Error("Authentication required");
      }
      throw new Error(`Failed to fetch tasks: ${response.statusText}`);
    }

    const data = await response.json();
    return data.data || data;
  }

  async createTask(taskData: TaskCreateData): Promise<Task> {
    const userId = await this.getCurrentUserId();
    if (!userId) {
      throw new Error("User not authenticated");
    }

    const response = await fetch(`${this.baseUrl}/api/${userId}/tasks`, {
      method: "POST",
      headers: await this.getHeaders(),
      body: JSON.stringify(taskData),
    });

    if (!response.ok) {
      if (response.status === 401) {
        this.setAuthToken(null);
        throw new Error("Authentication required");
      }
      const errorData = await response.json();
      throw new Error(errorData.detail || `Failed to create task: ${response.statusText}`);
    }

    const data = await response.json();
    return data.data || data;
  }

  async getTask(taskId: number): Promise<Task> {
    const userId = await this.getCurrentUserId();
    if (!userId) {
      throw new Error("User not authenticated");
    }

    const response = await fetch(`${this.baseUrl}/api/${userId}/tasks/${taskId}`, {
      method: "GET",
      headers: await this.getHeaders(),
    });

    if (!response.ok) {
      if (response.status === 401) {
        this.setAuthToken(null);
        throw new Error("Authentication required");
      }
      if (response.status === 404) {
        throw new Error("Task not found");
      }
      throw new Error(`Failed to fetch task: ${response.statusText}`);
    }

    const data = await response.json();
    return data.data || data;
  }

  async updateTask(taskId: number, taskData: TaskUpdateData): Promise<Task> {
    const userId = await this.getCurrentUserId();
    if (!userId) {
      throw new Error("User not authenticated");
    }

    const response = await fetch(`${this.baseUrl}/api/${userId}/tasks/${taskId}`, {
      method: "PUT",
      headers: await this.getHeaders(),
      body: JSON.stringify(taskData),
    });

    if (!response.ok) {
      if (response.status === 401) {
        this.setAuthToken(null);
        throw new Error("Authentication required");
      }
      if (response.status === 404) {
        throw new Error("Task not found");
      }
      const errorData = await response.json();
      throw new Error(errorData.detail || `Failed to update task: ${response.statusText}`);
    }

    const data = await response.json();
    return data.data || data;
  }

  async updateTaskCompletion(taskId: number, completed: boolean): Promise<Task> {
    const userId = await this.getCurrentUserId();
    if (!userId) {
      throw new Error("User not authenticated");
    }

    const response = await fetch(`${this.baseUrl}/api/${userId}/tasks/${taskId}/complete`, {
      method: "PATCH",
      headers: await this.getHeaders(),
      body: JSON.stringify({ completed }),
    });

    if (!response.ok) {
      if (response.status === 401) {
        this.setAuthToken(null);
        throw new Error("Authentication required");
      }
      if (response.status === 404) {
        throw new Error("Task not found");
      }
      const errorData = await response.json();
      throw new Error(errorData.detail || `Failed to update task completion: ${response.statusText}`);
    }

    const data = await response.json();
    return data.data || data;
  }

  async deleteTask(taskId: number): Promise<void> {
    const userId = await this.getCurrentUserId();
    if (!userId) {
      throw new Error("User not authenticated");
    }

    const response = await fetch(`${this.baseUrl}/api/${userId}/tasks/${taskId}`, {
      method: "DELETE",
      headers: await this.getHeaders(),
    });

    if (!response.ok) {
      if (response.status === 401) {
        this.setAuthToken(null);
        throw new Error("Authentication required");
      }
      if (response.status === 404) {
        throw new Error("Task not found");
      }
      const errorData = await response.json();
      throw new Error(errorData.detail || `Failed to delete task: ${response.statusText}`);
    }
  }
}

// Create singleton instance
export const apiClient = new ApiClient();

// React hook for using the API client
export const useApiClient = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const executeWithLoading = async <T>(fn: () => Promise<T>): Promise<T> => {
    setLoading(true);
    setError(null);
    try {
      const result = await fn();
      return result;
    } catch (err: any) {
      setError(err.message || "An error occurred");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { apiClient, loading, error, executeWithLoading };
};