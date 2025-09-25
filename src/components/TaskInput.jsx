import { useState } from 'react';
import { Plus } from 'lucide-react';

const TaskInput = ({ onAddTask }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      onAddTask(input);
      setInput('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <div className="flex gap-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a new task..."
          className="flex-1 px-4 py-3 bg-app-surface border border-gray-200 rounded-app-md text-base leading-7 focus:outline-none focus:ring-2 focus:ring-app-primary focus:border-transparent transition-all duration-200"
        />
        <button
          type="submit"
          className="px-6 py-3 bg-app-primary text-white rounded-app-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-app-primary focus:ring-offset-2 transition-all duration-200 flex items-center gap-2 font-medium"
        >
          <Plus size={20} />
          <span className="hidden sm:inline">Add Task</span>
        </button>
      </div>
    </form>
  );
};

export default TaskInput;