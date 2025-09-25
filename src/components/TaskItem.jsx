import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Trash2 } from 'lucide-react';

export function TaskItem({ task, onToggleComplete, onDeleteTask }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: task.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group bg-app-surface border border-gray-200 rounded-app-md shadow-app-card p-4 transition-all duration-app-base ease-app hover:shadow-lg ${
        isDragging ? 'opacity-50 rotate-2 z-50' : ''
      } ${task.isCompleted ? 'opacity-75' : ''}`}
    >
      <div className="flex items-center gap-3">
        {/* Drag Handle */}
        <button
          {...attributes}
          {...listeners}
          className="flex-shrink-0 p-1 text-gray-400 hover:text-gray-600 cursor-grab active:cursor-grabbing touch-manipulation min-w-[44px] min-h-[44px] flex items-center justify-center"
          aria-label="Drag to reorder task"
        >
          <GripVertical size={18} />
        </button>

        {/* Checkbox */}
        <div className="flex-shrink-0">
          <label className="flex items-center cursor-pointer min-w-[44px] min-h-[44px] justify-center">
            <input
              type="checkbox"
              checked={task.isCompleted}
              onChange={() => onToggleComplete(task.id)}
              className="w-5 h-5 text-app-accent bg-white border-2 border-gray-300 rounded focus:ring-app-accent focus:ring-2 transition-all duration-app-base ease-app"
            />
            <span className="sr-only">
              {task.isCompleted ? 'Mark as incomplete' : 'Mark as complete'}
            </span>
          </label>
        </div>

        {/* Task Content */}
        <div className="flex-1 min-w-0">
          <p className={`text-base leading-7 break-words transition-all duration-app-base ease-app ${
            task.isCompleted 
              ? 'line-through text-gray-500' 
              : 'text-app-text'
          }`}>
            {task.content}
          </p>
        </div>

        {/* Delete Button */}
        <button
          onClick={() => onDeleteTask(task.id)}
          className="flex-shrink-0 p-2 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all duration-app-base ease-app min-w-[44px] min-h-[44px] flex items-center justify-center"
          aria-label="Delete task"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}