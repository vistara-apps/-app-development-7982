import { useState } from 'react';
import TaskItem from './TaskItem';

const TaskList = ({ tasks, onToggle, onDelete, onReorder }) => {
  const [draggedIndex, setDraggedIndex] = useState(null);

  const handleDragStart = (index) => {
    setDraggedIndex(index);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  const handleDrop = (dragIndex, hoverIndex) => {
    if (dragIndex !== hoverIndex) {
      onReorder(dragIndex, hoverIndex);
    }
  };

  if (tasks.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 text-lg mb-2">No tasks yet</div>
        <div className="text-gray-500 text-sm">Add your first task above to get started!</div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {tasks.map((task, index) => (
        <TaskItem
          key={task.id}
          task={task}
          index={index}
          onToggle={onToggle}
          onDelete={onDelete}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          onDragOver={() => {}}
          onDrop={handleDrop}
        />
      ))}
    </div>
  );
};

export default TaskList;