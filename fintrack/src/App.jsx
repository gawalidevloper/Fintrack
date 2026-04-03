import React from 'react';
import { AppProvider } from './context/AppContext';
import Navbar    from './components/Navbar';
import Dashboard from './pages/Dashboard';

export default function App() {
  return (
    <AppProvider>
      {/* Outer shell: full-height, theme-aware background */}
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-200">
        <Navbar />
        <Dashboard />
      </div>
    </AppProvider>
  );
}
