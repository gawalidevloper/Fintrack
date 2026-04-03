import React from 'react';
import { useApp } from '../context/AppContext';

export default function Navbar() {
  const { role, toggleRole, darkMode, toggleDarkMode, resetData } = useApp();

  return (
    <header className="bg-white dark:bg-gray-800 border-b border-gray-100 dark:border-gray-700 sticky top-0 z-40">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center">
            {/* Pulse/chart icon */}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
              stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
            </svg>
          </div>
          <span className="font-semibold text-gray-900 dark:text-white text-base tracking-tight">
            FinTrack
          </span>
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-2 flex-wrap justify-end">
          {/* Role switcher */}
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-gray-400 dark:text-gray-500 hidden sm:inline">Role:</span>
            <button
              onClick={toggleRole}
              className={`text-xs font-semibold px-3 py-1 rounded-full transition-colors ${
                role === 'admin'
                  ? 'bg-emerald-50 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-900/70'
                  : 'bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/70'
              }`}
              title="Click to toggle role"
            >
              {role === 'admin' ? '⚙ Admin' : '👁 Viewer'}
            </button>
          </div>

          {/* Dark mode toggle */}
          <button
            onClick={toggleDarkMode}
            className="text-xs px-3 py-1 rounded-full border border-gray-200 dark:border-gray-600 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            title="Toggle dark mode"
          >
            {darkMode ? '☀ Light' : '◑ Dark'}
          </button>

          {/* Reset data */}
          <button
            onClick={() => { if (window.confirm('Reset to mock data?')) resetData(); }}
            className="text-xs px-3 py-1 rounded-full border border-gray-200 dark:border-gray-600 text-gray-400 dark:text-gray-500 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-500 hover:border-red-200 transition-colors"
            title="Reset to demo data"
          >
            Reset
          </button>
        </div>
      </div>
    </header>
  );
}
