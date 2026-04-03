import React, { useState } from 'react';
import SummaryCards   from '../components/SummaryCards';
import LineChart      from '../components/LineChart';
import PieChart       from '../components/PieChart';
import Transactions   from '../components/Transactions';
import Insights       from '../components/Insights';

const TABS = [
  { id: 'overview',      label: 'Overview' },
  { id: 'transactions',  label: 'Transactions' },
  { id: 'insights',      label: 'Insights' },
];

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <main className="max-w-screen-xl mx-auto px-4 sm:px-6 py-6">

      {/* Tab navigation */}
      <nav className="flex gap-1 bg-gray-100 dark:bg-gray-700/50 p-1 rounded-xl w-fit mb-6">
        {TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
              activeTab === tab.id
                ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {/* Overview tab */}
      {activeTab === 'overview' && (
        <div>
          <SummaryCards />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <LineChart />
            <PieChart  />
          </div>
        </div>
      )}

      {/* Transactions tab */}
      {activeTab === 'transactions' && (
        <div>
          <SummaryCards />
          <Transactions />
        </div>
      )}

      {/* Insights tab */}
      {activeTab === 'insights' && (
        <div>
          <SummaryCards />
          <Insights />
        </div>
      )}
    </main>
  );
}
