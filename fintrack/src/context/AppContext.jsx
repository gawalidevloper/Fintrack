import React, { createContext, useContext, useState, useEffect } from 'react';
import mockTransactions from '../data/mockTransactions';

const AppContext = createContext(null);

// Load from localStorage or fall back to mock data
function loadTransactions() {
  try {
    const saved = localStorage.getItem('fintrack_transactions');
    return saved ? JSON.parse(saved) : mockTransactions;
  } catch {
    return mockTransactions;
  }
}

export function AppProvider({ children }) {
  const [transactions, setTransactions] = useState(loadTransactions);
  const [role, setRole]     = useState('admin');   // 'admin' | 'viewer'
  const [darkMode, setDarkMode] = useState(false);

  // Persist transactions to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem('fintrack_transactions', JSON.stringify(transactions));
    } catch { /* storage unavailable */ }
  }, [transactions]);

  // Apply/remove dark class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  function addTransaction(tx) {
    setTransactions(prev => [...prev, { ...tx, id: Date.now() }]);
  }

  function deleteTransaction(id) {
    setTransactions(prev => prev.filter(t => t.id !== id));
  }

  function resetData() {
    setTransactions(mockTransactions);
    localStorage.removeItem('fintrack_transactions');
  }

  const toggleRole     = () => setRole(r => (r === 'admin' ? 'viewer' : 'admin'));
  const toggleDarkMode = () => setDarkMode(d => !d);

  return (
    <AppContext.Provider value={{
      transactions, addTransaction, deleteTransaction, resetData,
      role, toggleRole,
      darkMode, toggleDarkMode,
    }}>
      {children}
    </AppContext.Provider>
  );
}

// Custom hook for consuming context
export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>');
  return ctx;
}
