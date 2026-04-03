import React, { useEffect, useRef } from 'react';
import { Chart, registerables } from 'chart.js';
import { useApp } from '../context/AppContext';
import { MONTHS } from '../utils/format';

Chart.register(...registerables);

export default function LineChart() {
  const { transactions, darkMode } = useApp();
  const canvasRef = useRef(null);
  const chartRef  = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    // Destroy any existing chart instance before redrawing
    if (chartRef.current) chartRef.current.destroy();

    // Build per-month net balance (cumulative)
    const monthlyNet = Array(12).fill(0);
    transactions.forEach(t => {
      const m = new Date(t.date).getMonth();
      monthlyNet[m] += t.type === 'income' ? t.amount : -t.amount;
    });

    // Only show months that have data
    const usedMonths = transactions.map(t => new Date(t.date).getMonth());
    const minM = Math.min(...usedMonths);
    const maxM = Math.max(...usedMonths);
    const labels = MONTHS.slice(minM, maxM + 1);

    let running = 0;
    const cumulativeBalance = monthlyNet.slice(minM, maxM + 1).map(v => {
      running += v;
      return running;
    });

    const gridColor  = darkMode ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.06)';
    const tickColor  = darkMode ? '#9ca3af' : '#6b7280';

    chartRef.current = new Chart(canvasRef.current, {
      type: 'line',
      data: {
        labels,
        datasets: [{
          label: 'Balance',
          data: cumulativeBalance,
          borderColor: '#1D9E75',
          backgroundColor: 'rgba(29,158,117,0.12)',
          tension: 0.4,
          fill: true,
          pointRadius: 5,
          pointBackgroundColor: '#1D9E75',
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: ctx => ' ₹' + ctx.raw.toLocaleString('en-IN'),
            },
          },
        },
        scales: {
          y: {
            grid: { color: gridColor },
            ticks: {
              color: tickColor,
              callback: v => '₹' + Math.round(v / 1000) + 'k',
              font: { size: 11 },
            },
          },
          x: {
            grid: { display: false },
            ticks: { color: tickColor, font: { size: 11 } },
          },
        },
      },
    });

    return () => { if (chartRef.current) chartRef.current.destroy(); };
  }, [transactions, darkMode]);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-5 shadow-sm">
      <p className="text-xs font-medium uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-4">
        Balance Trend
      </p>
      <div style={{ position: 'relative', height: '220px' }}>
        <canvas ref={canvasRef} />
      </div>
    </div>
  );
}
