// components/tasks/TaskList.tsx
"use client";

import React, { useState, useEffect } from "react";
import { Task, useApiClient, apiClient } from "@/lib/api";
import TaskCard from "./TaskCard";
import TaskForm from "./TaskForm";
// Removed ToastProvider import

interface TaskListProps {
  userId: string;
}

const TaskList: React.FC<TaskListProps> = ({ userId }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const { loading, error, executeWithLoading } = useApiClient();

  // Load tasks
  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const loadedTasks = await executeWithLoading(() => apiClient.getTasks());
      setTasks(loadedTasks);
    } catch (err) {
      console.error("Failed to load tasks:", err);
    }
  };

  // Filter tasks based on selection
  const filteredTasks = tasks.filter(task => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true; // "all"
  });

  // Handlers
  const handleCreateTask = async (taskData: any) => {
    try {
      const newTask = await executeWithLoading(() => apiClient.createTask(taskData));
      setTasks([...tasks, newTask]);
      setShowForm(false);
    } catch (err) {
      console.error("Failed to create task:", err);
    }
  };

  const handleUpdateTask = async (taskData: any) => {
    if (!editingTask) return;

    try {
      const updatedTask = await executeWithLoading(() =>
        apiClient.updateTask(editingTask.id, taskData)
      );

      setTasks(tasks.map(t => t.id === editingTask.id ? updatedTask : t));
      setEditingTask(null);
    } catch (err) {
      console.error("Failed to update task:", err);
    }
  };

  const handleDeleteTask = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    try {
      await executeWithLoading(() => apiClient.deleteTask(id));
      setTasks(tasks.filter(task => task.id !== id));
    } catch (err) {
      console.error("Failed to delete task:", err);
    }
  };

  const handleToggleComplete = async (id: number, completed: boolean) => {
    try {
      const updatedTask = await executeWithLoading(() =>
        apiClient.updateTaskCompletion(id, completed)
      );

      setTasks(tasks.map(task =>
        task.id === id ? updatedTask : task
      ));
    } catch (err) {
      console.error("Failed to update task completion:", err);
    }
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleFormSubmit = (taskData: any) => {
    if (editingTask) {
      handleUpdateTask(taskData);
    } else {
      handleCreateTask(taskData);
    }
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingTask(null);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">My Tasks</h1>
        <button
          onClick={() => setShowForm(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          Add Task
        </button>
      </div>

      {/* Filter Controls */}
      <div className="mb-6 flex space-x-4">
        {(["all", "active", "completed"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-md capitalize ${
              filter === f
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Task Form */}
      {showForm && (
        <div className="mb-6">
          <TaskForm
            taskId={editingTask?.id}
            initialData={editingTask ? {
              title: editingTask.title,
              description: editingTask.description || ""
            } : undefined}
            onSubmit={handleFormSubmit}
            onCancel={handleCancelForm}
          />
        </div>
      )}

      {/* Loading/Error Messages */}
      {loading && <div className="text-center py-4">Loading tasks...</div>}
      {error && <div className="text-center py-4 text-red-500">{error}</div>}

      {/* Task List */}
      {!loading && !error && (
        <div>
          {filteredTasks.length > 0 ? (
            filteredTasks.map(task => (
              <TaskCard
                key={task.id}
                task={task}
                onEdit={handleEditTask}
                onDelete={handleDeleteTask}
                onToggleComplete={handleToggleComplete}
              />
            ))
          ) : (
            <div className="text-center py-8 text-gray-500">
              {filter === "active"
                ? "No active tasks. Great job!"
                : filter === "completed"
                  ? "No completed tasks yet."
                  : "No tasks yet. Add your first task!"}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default TaskList;