import { useState } from 'react';
import { GripVertical, Trash2 } from 'lucide-react';

const TaskItem = ({ 
  task, 
  index, 
  onToggle, 
  onDelete, 
  onDragStart, 
  onDragEnd, 
  onDragOver, 
  onDrop 
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragStart = (e) => {
    setIsDragging(true);
    e.dataTransfer.setData('text/plain', index.toString());
    e.dataTransfer.effectAllowed = 'move';
    onDragStart(index);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
    onDragEnd();
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const dragIndex = parseInt(e.dataTransfer.getData('text/plain'));
    onDrop(dragIndex, index);
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`
        group flex items-center gap-3 p-4 bg-app-surface rounded-app-md shadow-card border border-gray-100
        hover:shadow-lg transition-all duration-200 cursor-move
        ${isDragging ? 'task-item-dragging' : ''}
        ${isDragOver ? 'task-item-drag-over' : ''}
      `}
    >
      <div className="flex-shrink-0 text-gray-400 group-hover:text-gray-600 transition-colors duration-200">
        <GripVertical size={20} />
      </div>
      
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <input
          type="checkbox"
          checked={task.isCompleted}
          onChange={() => onToggle(task.id)}
          className="w-5 h-5 text-app-accent bg-white border border-gray-300 rounded focus:ring-app-accent focus:ring-2 cursor-pointer"
        />
        
        <span 
          className={`
            flex-1 text-base leading-7 break-words transition-all duration-200
            ${task.isCompleted 
              ? 'line-through text-gray-500' 
              : 'text-app-text'
            }
          `}
        >
          {task.content}
        </span>
      </div>
      
      <button
        onClick={() => onDelete(task.id)}
        className="flex-shrink-0 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-app-sm transition-all duration-200 opacity-0 group-hover:opacity-100"
        aria-label="Delete task"
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
};

export default TaskItem;