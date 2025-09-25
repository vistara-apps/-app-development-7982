import React, { useState, useMemo } from 'react';
import { AppShell } from './components/AppShell';
import { AddTaskForm } from './components/AddTaskForm';
import { TaskList } from './components/TaskList';
import { useLocalStorage } from './hooks/useLocalStorage';
import { createTask, sortTasksByOrder } from './utils/taskUtils';

function App() {
  const [tasks, setTasks] = useLocalStorage('taskflow-tasks', []);
  const [activeTaskId, setActiveTaskId] = useState(null);

  // Sort tasks by order for consistent display
  const sortedTasks = useMemo(() => sortTasksByOrder(tasks), [tasks]);

  // Find active task for drag overlay
  const activeTask = useMemo(() => 
    tasks.find(task => task.id === activeTaskId), 
    [tasks, activeTaskId]
  );

  const handleAddTask = (content) => {
    const newTask = createTask(content);
    setTasks(prevTasks => [...prevTasks, newTask]);
  };

  const handleToggleComplete = (taskId) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId
          ? { ...task, isCompleted: !task.isCompleted }
          : task
      )
    );
  };

  const handleDeleteTask = (taskId) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
  };

  const handleReorderTasks = (reorderedTasks) => {
    setTasks(reorderedTasks);
  };

  const handleDragStart = (event) => {
    setActiveTaskId(event.active.id);
  };

  const handleDragEnd = () => {
    setActiveTaskId(null);
  };

  // Statistics
  const completedCount = tasks.filter(task => task.isCompleted).length;
  const totalCount = tasks.length;

  return (
    <AppShell>
      <AddTaskForm onAddTask={handleAddTask} />
      
      {/* Task Statistics */}
      {totalCount > 0 && (
        <div className="mb-app-lg p-4 bg-app-surface rounded-app-md shadow-app-card">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <p className="text-sm text-gray-600">
              <span className="font-medium">{totalCount}</span> {totalCount === 1 ? 'task' : 'tasks'} total
            </p>
            <p className="text-sm text-gray-600">
              <span className="font-medium text-app-accent">{completedCount}</span> completed
            </p>
          </div>
          {totalCount > 0 && (
            <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-app-accent h-2 rounded-full transition-all duration-app-base ease-app"
                style={{ width: `${(completedCount / totalCount) * 100}%` }}
              ></div>
            </div>
          )}
        </div>
      )}

      <TaskList
        tasks={sortedTasks}
        onReorderTasks={handleReorderTasks}
        onToggleComplete={handleToggleComplete}
        onDeleteTask={handleDeleteTask}
        activeTask={activeTask}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      />
    </AppShell>
  );
}

export default App;