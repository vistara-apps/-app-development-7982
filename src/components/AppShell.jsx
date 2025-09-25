import React from 'react';

export function AppShell({ children }) {
  return (
    <div className="min-h-screen bg-app-bg">
      <div className="container mx-auto max-w-3xl px-4 py-app-lg">
        {/* Header */}
        <header className="text-center mb-app-lg">
          <h1 className="text-4xl font-semibold text-app-text mb-2">
            TaskFlow Forge
          </h1>
          <p className="text-gray-600">
            Organize your life, visually reorder your tasks
          </p>
        </header>

        {/* Main Content */}
        <main>
          {children}
        </main>

        {/* Footer */}
        <footer className="text-center mt-12 pt-app-lg border-t border-gray-200">
          <p className="text-sm text-gray-500">
            Tasks are automatically saved to your browser's local storage
          </p>
        </footer>
      </div>
    </div>
  );
}