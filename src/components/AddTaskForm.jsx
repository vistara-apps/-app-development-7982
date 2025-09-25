import React, { useState } from 'react';
import { Plus } from 'lucide-react';

export function AddTaskForm({ onAddTask }) {
  const [taskContent, setTaskContent] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (taskContent.trim()) {
      onAddTask(taskContent);
      setTaskContent('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-app-lg">
      <div className="flex flex-col sm:flex-row gap-app-md">
        <div className="flex-1">
          <label htmlFor="new-task" className="sr-only">
            Add new task
          </label>
          <input
            id="new-task"
            type="text"
            value={taskContent}
            onChange={(e) => setTaskContent(e.target.value)}
            placeholder="What needs to be done?"
            className="w-full px-4 py-3 text-base leading-7 bg-app-surface border border-gray-200 rounded-app-md shadow-sm focus:ring-2 focus:ring-app-primary focus:border-app-primary transition-all duration-app-base ease-app"
            maxLength={500}
          />
        </div>
        <button
          type="submit"
          disabled={!taskContent.trim()}
          className="flex items-center justify-center gap-2 px-6 py-3 bg-app-primary text-white font-medium rounded-app-md shadow-sm hover:bg-blue-600 focus:ring-2 focus:ring-app-primary focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-app-base ease-app min-w-[120px]"
        >
          <Plus size={18} />
          <span className="hidden sm:inline">Add Task</span>
          <span className="sm:hidden">Add</span>
        </button>
      </div>
    </form>
  );
}