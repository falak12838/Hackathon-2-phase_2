// frontend/__tests__/api.test.ts
import { apiClient } from '@/lib/api';

// Mock the fetch API
global.fetch = jest.fn();

describe('API Client', () => {
  beforeEach(() => {
    // Clear mock between tests
    (global.fetch as jest.MockedFunction<typeof fetch>).mockClear();
  });

  it('should get tasks for a user', async () => {
    // Mock the fetch response
    const mockTasks = [
      {
        id: 1,
        user_id: 'user123',
        title: 'Test Task',
        description: 'Test Description',
        completed: false,
        created_at: '2023-01-01T00:00:00Z',
        updated_at: '2023-01-01T00:00:00Z'
      }
    ];
    
    (global.fetch as jest.MockedFunction<typeof fetch>).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ data: mockTasks })
    } as Response);

    // Mock the token
    Object.defineProperty(window, 'localStorage', {
      value: {
        getItem: jest.fn().mockReturnValue('mock-token'),
        setItem: jest.fn(),
        removeItem: jest.fn(),
      },
      writable: true,
    });

    const tasks = await apiClient.getTasks();
    expect(tasks).toEqual(mockTasks);
    expect(global.fetch).toHaveBeenCalledWith(
      expect.stringContaining('/api/user123/tasks'),
      expect.objectContaining({
        method: 'GET',
        headers: expect.objectContaining({
          'Authorization': 'Bearer mock-token'
        })
      })
    );
  });

  it('should create a new task', async () => {
    const newTask = {
      title: 'New Task',
      description: 'New Description'
    };
    
    const createdTask = {
      id: 1,
      user_id: 'user123',
      title: 'New Task',
      description: 'New Description',
      completed: false,
      created_at: '2023-01-01T00:00:00Z',
      updated_at: '2023-01-01T00:00:00Z'
    };
    
    (global.fetch as jest.MockedFunction<typeof fetch>).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ data: createdTask })
    } as Response);

    // Mock the token
    Object.defineProperty(window, 'localStorage', {
      value: {
        getItem: jest.fn().mockReturnValue('mock-token'),
        setItem: jest.fn(),
        removeItem: jest.fn(),
      },
      writable: true,
    });

    const result = await apiClient.createTask(newTask);
    expect(result).toEqual(createdTask);
    expect(global.fetch).toHaveBeenCalledWith(
      expect.stringContaining('/api/user123/tasks'),
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify(newTask)
      })
    );
  });

  it('should handle errors properly', async () => {
    (global.fetch as jest.MockedFunction<typeof fetch>).mockResolvedValueOnce({
      ok: false,
      status: 401,
      json: async () => ({ detail: 'Unauthorized' })
    } as Response);

    // Mock the token
    Object.defineProperty(window, 'localStorage', {
      value: {
        getItem: jest.fn().mockReturnValue('invalid-token'),
        setItem: jest.fn(),
        removeItem: jest.fn(),
      },
      writable: true,
    });

    await expect(apiClient.getTasks()).rejects.toThrow('Authentication required');
  });
});