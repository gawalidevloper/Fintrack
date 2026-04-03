import React from 'react';
import { useApp } from '../context/AppContext';
import { formatINR } from '../utils/format';

// A single metric card
function Card({ label, value, sub, trend }) {
  const trendClass =
    trend === 'up'   ? 'text-emerald-600 dark:text-emerald-400' :
    trend === 'down' ? 'text-red-500 dark:text-red-400' :
                       'text-gray-400';

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-5 flex flex-col gap-1 shadow-sm hover:shadow-md transition-shadow">
      <p className="text-xs font-medium uppercase tracking-widest text-gray-400 dark:text-gray-500">
        {label}
      </p>
      <p className="text-2xl font-semibold text-gray-900 dark:text-white font-mono tracking-tight">
        {value}
      </p>
      <p className={`text-xs font-medium ${trendClass}`}>{sub}</p>
    </div>
  );
}

export default function SummaryCards() {
  const { transactions } = useApp();

  const income  = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const balance = income - expense;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
      <Card
        label="Total Balance"
        value={formatINR(balance)}
        sub={balance >= 0 ? '▲ Net positive' : '▼ Net deficit'}
        trend={balance >= 0 ? 'up' : 'down'}
      />
      <Card
        label="Total Income"
        value={formatINR(income)}
        sub="All credits combined"
        trend="up"
      />
      <Card
        label="Total Expenses"
        value={formatINR(expense)}
        sub="All debits combined"
        trend="down"
      />
    </div>
  );
}
