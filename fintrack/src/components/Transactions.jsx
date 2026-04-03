import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { formatINR } from '../utils/format';
import { CATEGORY_COLORS } from '../data/categories';
import TransactionModal from './TransactionModal';

// Small sort indicator arrows
function SortIcon({ active, dir }) {
  if (!active) return <span className="text-gray-300 dark:text-gray-600 ml-1">↕</span>;
  return <span className="text-emerald-600 ml-1">{dir === 1 ? '↑' : '↓'}</span>;
}

// Type pill badge
function TypePill({ type }) {
  return type === 'income'
    ? <span className="inline-block px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-50 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400">Income</span>
    : <span className="inline-block px-2 py-0.5 rounded-full text-xs font-medium bg-red-50 dark:bg-red-900/40 text-red-600 dark:text-red-400">Expense</span>;
}

export default function Transactions() {
  const { transactions, addTransaction, deleteTransaction, role } = useApp();

  const [search,  setSearch]  = useState('');
  const [filter,  setFilter]  = useState('all');      // 'all' | 'income' | 'expense'
  const [sort,    setSort]    = useState({ key: 'date', dir: -1 });
  const [modal,   setModal]   = useState(false);

  // Toggle sort column; flip direction if same column clicked again
  function toggleSort(key) {
    setSort(s => s.key === key ? { key, dir: -s.dir } : { key, dir: -1 });
  }

  // Derive filtered + sorted list
  const rows = useMemo(() => {
    return transactions
      .filter(t => filter === 'all' || t.type === filter)
      .filter(t =>
        t.desc.toLowerCase().includes(search.toLowerCase()) ||
        t.category.toLowerCase().includes(search.toLowerCase())
      )
      .sort((a, b) => {
        if (sort.key === 'date')   return sort.dir * (new Date(a.date) - new Date(b.date));
        if (sort.key === 'amount') return sort.dir * (a.amount - b.amount);
        return 0;
      });
  }, [transactions, search, filter, sort]);

  return (
    <div>
      {/* Toolbar */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden">
        <div className="flex flex-wrap items-center gap-3 p-4 border-b border-gray-100 dark:border-gray-700">
          {/* Search */}
          <input
            type="text"
            placeholder="Search by description or category…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="flex-1 min-w-[180px] text-sm px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-gray-100 outline-none focus:border-emerald-500 transition-colors"
          />

          {/* Type filter */}
          <select
            value={filter}
            onChange={e => setFilter(e.target.value)}
            className="text-sm px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-200 outline-none cursor-pointer"
          >
            <option value="all">All types</option>
            <option value="income">Income only</option>
            <option value="expense">Expenses only</option>
          </select>

          {/* Add button — admin only */}
          {role === 'admin' && (
            <button
              onClick={() => setModal(true)}
              className="px-4 py-2 text-sm rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-medium transition-colors whitespace-nowrap"
            >
              + Add Transaction
            </button>
          )}
        </div>

        {/* Table */}
        {rows.length === 0 ? (
          <div className="py-16 text-center text-gray-400 dark:text-gray-500 text-sm">
            <p className="text-3xl mb-2">🔍</p>
            <p>No transactions match your filters.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left">
                  {/* Sortable: Date */}
                  <th
                    className="px-5 py-3 text-xs font-medium uppercase tracking-wider text-gray-400 dark:text-gray-500 cursor-pointer select-none whitespace-nowrap hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
                    onClick={() => toggleSort('date')}
                  >
                    Date <SortIcon active={sort.key === 'date'} dir={sort.dir} />
                  </th>
                  <th className="px-5 py-3 text-xs font-medium uppercase tracking-wider text-gray-400 dark:text-gray-500">
                    Description
                  </th>
                  <th className="px-5 py-3 text-xs font-medium uppercase tracking-wider text-gray-400 dark:text-gray-500">
                    Category
                  </th>
                  <th className="px-5 py-3 text-xs font-medium uppercase tracking-wider text-gray-400 dark:text-gray-500">
                    Type
                  </th>
                  {/* Sortable: Amount */}
                  <th
                    className="px-5 py-3 text-xs font-medium uppercase tracking-wider text-gray-400 dark:text-gray-500 text-right cursor-pointer select-none whitespace-nowrap hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
                    onClick={() => toggleSort('amount')}
                  >
                    Amount <SortIcon active={sort.key === 'amount'} dir={sort.dir} />
                  </th>
                  {/* Delete column — admin only */}
                  {role === 'admin' && <th className="px-5 py-3" />}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 dark:divide-gray-700/60">
                {rows.map(t => (
                  <tr
                    key={t.id}
                    className="hover:bg-gray-50/70 dark:hover:bg-gray-700/40 transition-colors"
                  >
                    <td className="px-5 py-3.5 text-xs text-gray-400 dark:text-gray-500 font-mono whitespace-nowrap">
                      {t.date}
                    </td>
                    <td className="px-5 py-3.5 text-gray-800 dark:text-gray-200 font-medium">
                      {t.desc}
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
                        <span
                          className="w-2 h-2 rounded-full flex-shrink-0"
                          style={{ background: CATEGORY_COLORS[t.category] || '#888' }}
                        />
                        {t.category}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <TypePill type={t.type} />
                    </td>
                    <td className={`px-5 py-3.5 text-right font-mono font-semibold whitespace-nowrap ${
                      t.type === 'income'
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-red-500 dark:text-red-400'
                    }`}>
                      {t.type === 'income' ? '+' : '-'}{formatINR(t.amount)}
                    </td>
                    {role === 'admin' && (
                      <td className="px-4 py-3.5 text-center">
                        <button
                          onClick={() => deleteTransaction(t.id)}
                          className="text-gray-300 dark:text-gray-600 hover:text-red-500 dark:hover:text-red-400 transition-colors text-base leading-none"
                          title="Delete transaction"
                        >
                          ✕
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Result count */}
      {rows.length > 0 && (
        <p className="text-xs text-gray-400 dark:text-gray-500 mt-2 px-1">
          Showing {rows.length} of {transactions.length} transactions
        </p>
      )}

      {/* Add transaction modal */}
      {modal && (
        <TransactionModal
          onClose={() => setModal(false)}
          onAdd={addTransaction}
        />
      )}
    </div>
  );
}
