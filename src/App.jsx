import { useTasks } from './hooks/useTasks';
import AppHeader from './components/AppHeader';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';

function App() {
  const { tasks, addTask, toggleTask, deleteTask, reorderTasks } = useTasks();

  const completedCount = tasks.filter(task => task.isCompleted).length;
  const totalCount = tasks.length;

  return (
    <div className="min-h-screen bg-app-bg">
      <div className="container max-w-3xl mx-auto px-4 py-8">
        <AppHeader completedCount={completedCount} totalCount={totalCount} />
        
        <div className="bg-app-surface rounded-app-lg shadow-card p-6 mb-6">
          <TaskInput onAddTask={addTask} />
        </div>
        
        <div className="bg-app-surface rounded-app-lg shadow-card p-6">
          <TaskList
            tasks={tasks}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onReorder={reorderTasks}
          />
        </div>
        
        {tasks.length > 0 && (
          <div className="text-center mt-6 text-sm text-gray-500">
            💡 Drag tasks to reorder them. Your progress is automatically saved.
          </div>
        )}
      </div>
    </div>
  );
}

export default App;