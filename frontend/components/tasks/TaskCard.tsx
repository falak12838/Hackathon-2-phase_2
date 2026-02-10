// components/tasks/TaskCard.tsx
"use client";

import React from "react";
import { Task, useApiClient } from "@/lib/api";

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
  onToggleComplete: (id: number, completed: boolean) => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onEdit, onDelete, onToggleComplete }) => {
  const { loading } = useApiClient();

  const handleToggleComplete = () => {
    onToggleComplete(task.id, !task.completed);
  };

  return (
    <div className={`border rounded-lg p-4 mb-3 shadow-sm transition-all duration-200 ${
      task.completed
        ? "bg-green-50 border-green-200"
        : "bg-white border-gray-200 hover:shadow-md"
    }`}>
      <div className="flex items-start">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={handleToggleComplete}
          className="mt-1 h-5 w-5 text-blue-600 rounded focus:ring-blue-500"
          disabled={loading}
        />
        <div className="ml-3 flex-1 min-w-0">
          <h3 className={`text-lg font-medium ${
            task.completed ? "line-through text-gray-500" : "text-gray-900"
          }`}>
            {task.title}
          </h3>
          {task.description && (
            <p className={`mt-1 text-gray-600 ${
              task.completed ? "line-through" : ""
            }`}>
              {task.description}
            </p>
          )}
          <div className="mt-2 text-xs text-gray-500">
            Created: {new Date(task.created_at).toLocaleDateString()}
            {task.updated_at !== task.created_at && (
              <span>, Updated: {new Date(task.updated_at).toLocaleDateString()}</span>
            )}
          </div>
        </div>
        <div className="flex space-x-2 ml-2">
          <button
            onClick={() => onEdit(task)}
            className="text-blue-600 hover:text-blue-800 focus:outline-none"
            disabled={loading}
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="text-red-600 hover:text-red-800 focus:outline-none"
            disabled={loading}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;