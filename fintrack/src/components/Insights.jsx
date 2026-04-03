import React from 'react';
import { useApp } from '../context/AppContext';
import { formatINR, MONTHS } from '../utils/format';
import { CATEGORY_COLORS } from '../data/categories';

// Individual insight card
function InsightCard({ icon, bg, label, value, desc }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-5 shadow-sm hover:shadow-md transition-shadow">
      <div
        className="w-9 h-9 rounded-xl flex items-center justify-center text-lg mb-3"
        style={{ background: bg }}
      >
        {icon}
      </div>
      <p className="text-xs font-medium uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-1">
        {label}
      </p>
      <p className="text-xl font-semibold text-gray-900 dark:text-white font-mono">
        {value}
      </p>
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">
        {desc}
      </p>
    </div>
  );
}

// Horizontal bar showing category breakdown
function CategoryBar({ transactions }) {
  const catMap = {};
  transactions
    .filter(t => t.type === 'expense')
    .forEach(t => { catMap[t.category] = (catMap[t.category] || 0) + t.amount; });

  const total  = Object.values(catMap).reduce((s, v) => s + v, 0);
  const sorted = Object.entries(catMap).sort((a, b) => b[1] - a[1]).slice(0, 6);

  if (total === 0) return null;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-5 shadow-sm mb-6">
      <p className="text-xs font-medium uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-4">
        Expense Breakdown
      </p>
      <div className="flex h-3 rounded-full overflow-hidden gap-0.5 mb-4">
        {sorted.map(([cat, amt]) => (
          <div
            key={cat}
            className="h-full rounded-full"
            style={{
              width: `${(amt / total) * 100}%`,
              background: CATEGORY_COLORS[cat] || '#888',
            }}
            title={`${cat}: ${formatINR(amt)}`}
          />
        ))}
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {sorted.map(([cat, amt]) => (
          <div key={cat} className="flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-sm flex-shrink-0"
              style={{ background: CATEGORY_COLORS[cat] || '#888' }}
            />
            <div>
              <p className="text-xs font-medium text-gray-700 dark:text-gray-300">{cat}</p>
              <p className="text-xs text-gray-400 dark:text-gray-500">{formatINR(amt)} · {Math.round((amt / total) * 100)}%</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Insights() {
  const { transactions } = useApp();

  // Month-based expense helpers
  const monthExpenses = m =>
    transactions
      .filter(t => t.type === 'expense' && new Date(t.date).getMonth() === m)
      .reduce((s, t) => s + t.amount, 0);

  const monthIncome = m =>
    transactions
      .filter(t => t.type === 'income' && new Date(t.date).getMonth() === m)
      .reduce((s, t) => s + t.amount, 0);

  // Determine active months from data
  const usedMonths = [...new Set(transactions.map(t => new Date(t.date).getMonth()))].sort();
  const lastM  = usedMonths[usedMonths.length - 2] ?? 0;
  const thisM  = usedMonths[usedMonths.length - 1] ?? 1;

  const thisExp  = monthExpenses(thisM);
  const lastExp  = monthExpenses(lastM);
  const pct      = lastExp > 0 ? Math.round(((thisExp - lastExp) / lastExp) * 100) : 0;
  const pctLabel = pct > 0 ? `+${pct}% more than last month` : pct < 0 ? `${pct}% less than last month` : 'Same as last month';

  // Top spending category (all-time)
  const catMap = {};
  transactions.filter(t => t.type === 'expense').forEach(t => {
    catMap[t.category] = (catMap[t.category] || 0) + t.amount;
  });
  const topCat = Object.entries(catMap).sort((a, b) => b[1] - a[1])[0] || ['N/A', 0];

  // Savings rate
  const totalIncome  = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const savingsRate  = totalIncome > 0 ? Math.round(((totalIncome - totalExpense) / totalIncome) * 100) : 0;

  // Average monthly expense across active months
  const avgMonthlyExp = usedMonths.length > 0
    ? Math.round(usedMonths.reduce((s, m) => s + monthExpenses(m), 0) / usedMonths.length)
    : 0;

  // Best savings month
  const bestMonth = usedMonths.reduce((best, m) => {
    const net = monthIncome(m) - monthExpenses(m);
    return net > (monthIncome(best) - monthExpenses(best)) ? m : best;
  }, usedMonths[0] ?? 0);

  const cards = [
    {
      icon: '🏆', bg: '#E1F5EE',
      label: 'Top spending category',
      value: topCat[0],
      desc: `${formatINR(topCat[1])} total across all months`,
    },
    {
      icon: '📅', bg: '#E6F1FB',
      label: `${MONTHS[thisM]} vs ${MONTHS[lastM]}`,
      value: pctLabel,
      desc: `Spent ${formatINR(thisExp)} this month vs ${formatINR(lastExp)} last month`,
    },
    {
      icon: '💰', bg: '#FAEEDA',
      label: 'Savings rate',
      value: `${savingsRate}%`,
      desc: 'Of total income retained after expenses',
    },
    {
      icon: '📊', bg: '#EEF2FF',
      label: 'Avg monthly expense',
      value: formatINR(avgMonthlyExp),
      desc: `Average over ${usedMonths.length} recorded month${usedMonths.length !== 1 ? 's' : ''}`,
    },
    {
      icon: '⭐', bg: '#FEF3C7',
      label: 'Best savings month',
      value: MONTHS[bestMonth] ?? '—',
      desc: `Highest net surplus: ${formatINR(monthIncome(bestMonth) - monthExpenses(bestMonth))}`,
    },
    {
      icon: '💳', bg: '#FCE7F3',
      label: 'Total transactions',
      value: String(transactions.length),
      desc: `${transactions.filter(t => t.type === 'income').length} income · ${transactions.filter(t => t.type === 'expense').length} expenses`,
    },
  ];

  return (
    <div>
      <CategoryBar transactions={transactions} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map(c => <InsightCard key={c.label} {...c} />)}
      </div>
    </div>
  );
}
