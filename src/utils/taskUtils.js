// Generate unique ID for tasks
export function generateId() {
  return `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

// Create a new task object
export function createTask(content) {
  return {
    id: generateId(),
    content: content.trim(),
    isCompleted: false,
    order: Date.now(), // Use timestamp for initial ordering
  };
}

// Sort tasks by order
export function sortTasksByOrder(tasks) {
  return [...tasks].sort((a, b) => a.order - b.order);
}

// Update task order after drag and drop
export function reorderTasks(tasks, activeId, overId) {
  const oldIndex = tasks.findIndex(task => task.id === activeId);
  const newIndex = tasks.findIndex(task => task.id === overId);
  
  if (oldIndex === -1 || newIndex === -1) return tasks;
  
  const reorderedTasks = [...tasks];
  const [movedTask] = reorderedTasks.splice(oldIndex, 1);
  reorderedTasks.splice(newIndex, 0, movedTask);
  
  // Update order values to maintain consistent sorting
  return reorderedTasks.map((task, index) => ({
    ...task,
    order: index,
  }));
}