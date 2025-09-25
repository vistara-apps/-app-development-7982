import { CheckSquare, Zap } from 'lucide-react';

const AppHeader = ({ completedCount, totalCount }) => {
  return (
    <div className="text-center mb-8">
      <div className="flex items-center justify-center gap-3 mb-4">
        <div className="p-3 bg-gradient-to-br from-app-primary to-purple-600 rounded-app-lg text-white">
          <CheckSquare size={32} />
        </div>
        <div>
          <h1 className="text-4xl font-semibold text-app-text">TaskFlow Forge</h1>
          <p className="text-sm text-gray-600 mt-1">Organize your life, visually reorder your tasks</p>
        </div>
      </div>
      
      {totalCount > 0 && (
        <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
          <Zap size={16} className="text-app-accent" />
          <span>
            {completedCount} of {totalCount} tasks completed
          </span>
        </div>
      )}
    </div>
  );
};

export default AppHeader;