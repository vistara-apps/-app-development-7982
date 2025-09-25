import { useState, useEffect } from 'react';
import { loadTasks, saveTasks, generateId } from '../utils/localStorage';

export const useTasks = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const savedTasks = loadTasks();
    setTasks(savedTasks);
  }, []);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const addTask = (content) => {
    if (!content.trim()) return;
    
    const newTask = {
      id: generateId(),
      content: content.trim(),
      isCompleted: false,
      order: tasks.length
    };

    setTasks(prev => [...prev, newTask]);
  };

  const toggleTask = (taskId) => {
    setTasks(prev => 
      prev.map(task => 
        task.id === taskId 
          ? { ...task, isCompleted: !task.isCompleted }
          : task
      )
    );
  };

  const deleteTask = (taskId) => {
    setTasks(prev => prev.filter(task => task.id !== taskId));
  };

  const reorderTasks = (dragIndex, hoverIndex) => {
    setTasks(prev => {
      const newTasks = [...prev];
      const [draggedTask] = newTasks.splice(dragIndex, 1);
      newTasks.splice(hoverIndex, 0, draggedTask);
      
      // Update order property
      return newTasks.map((task, index) => ({
        ...task,
        order: index
      }));
    });
  };

  return {
    tasks,
    addTask,
    toggleTask,
    deleteTask,
    reorderTasks
  };
};