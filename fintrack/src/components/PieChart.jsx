import React, { useEffect, useRef } from 'react';
import { Chart, registerables } from 'chart.js';
import { useApp } from '../context/AppContext';
import { CATEGORY_COLORS } from '../data/categories';
import { formatINR } from '../utils/format';

Chart.register(...registerables);

export default function PieChart() {
  const { transactions, darkMode } = useApp();
  const canvasRef = useRef(null);
  const chartRef  = useRef(null);

  // Aggregate expenses by category
  const catMap = {};
  transactions
    .filter(t => t.type === 'expense')
    .forEach(t => { catMap[t.category] = (catMap[t.category] || 0) + t.amount; });

  const sorted  = Object.entries(catMap).sort((a, b) => b[1] - a[1]);
  const labels  = sorted.map(e => e[0]);
  const data    = sorted.map(e => e[1]);
  const colors  = labels.map(l => CATEGORY_COLORS[l] || '#888780');

  useEffect(() => {
    if (!canvasRef.current) return;
    if (chartRef.current) chartRef.current.destroy();

    chartRef.current = new Chart(canvasRef.current, {
      type: 'doughnut',
      data: {
        labels,
        datasets: [{
          data,
          backgroundColor: colors,
          borderWidth: 3,
          borderColor: darkMode ? '#1f2937' : '#ffffff',
          hoverOffset: 6,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '65%',
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: ctx => ` ${ctx.label}: ${formatINR(ctx.raw)}`,
            },
          },
        },
      },
    });

    return () => { if (chartRef.current) chartRef.current.destroy(); };
  }, [transactions, darkMode]);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-5 shadow-sm">
      <p className="text-xs font-medium uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-4">
        Spending by Category
      </p>

      {/* Doughnut canvas */}
      <div style={{ position: 'relative', height: '200px' }}>
        <canvas ref={canvasRef} />
      </div>

      {/* Custom legend — top 5 categories */}
      <div className="flex flex-wrap gap-x-4 gap-y-2 mt-4">
        {sorted.slice(0, 6).map(([cat, amt]) => (
          <div key={cat} className="flex items-center gap-1.5">
            <span
              className="w-2.5 h-2.5 rounded-sm flex-shrink-0"
              style={{ background: CATEGORY_COLORS[cat] || '#888' }}
            />
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {cat}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
