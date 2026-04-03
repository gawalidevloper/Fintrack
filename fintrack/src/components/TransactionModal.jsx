import React, { useState } from 'react';
import { CATEGORIES } from '../data/categories';

const EMPTY_FORM = {
  date: new Date().toISOString().split('T')[0],
  desc: '',
  amount: '',
  category: 'Food',
  type: 'expense',
};

export default function TransactionModal({ onClose, onAdd }) {
  const [form, setForm]   = useState(EMPTY_FORM);
  const [error, setError] = useState('');

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }));

  function handleSubmit() {
    if (!form.desc.trim()) return setError('Description is required.');
    const amt = parseFloat(form.amount);
    if (!form.amount || isNaN(amt) || amt <= 0) return setError('Enter a valid positive amount.');
    setError('');
    onAdd({ ...form, amount: amt });
    onClose();
  }

  // Close when clicking the backdrop
  function handleBackdrop(e) {
    if (e.target === e.currentTarget) onClose();
  }

  return (
    <div
      className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={handleBackdrop}
    >
      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-2xl w-full max-w-md p-6 animate-fade-in">
        <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-5">
          Add Transaction
        </h2>

        {/* Date */}
        <Field label="Date">
          <input
            type="date"
            value={form.date}
            onChange={e => set('date', e.target.value)}
            className="field-input"
          />
        </Field>

        {/* Description */}
        <Field label="Description">
          <input
            type="text"
            value={form.desc}
            onChange={e => set('desc', e.target.value)}
            placeholder="e.g. Grocery store"
            className="field-input"
          />
        </Field>

        {/* Amount */}
        <Field label="Amount (₹)">
          <input
            type="number"
            value={form.amount}
            onChange={e => set('amount', e.target.value)}
            placeholder="0"
            min="1"
            className="field-input"
          />
        </Field>

        {/* Category */}
        <Field label="Category">
          <select value={form.category} onChange={e => set('category', e.target.value)} className="field-input">
            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
        </Field>

        {/* Type */}
        <Field label="Type">
          <div className="flex gap-3">
            {['expense', 'income'].map(t => (
              <label key={t} className="flex items-center gap-2 cursor-pointer text-sm text-gray-700 dark:text-gray-300">
                <input
                  type="radio"
                  name="type"
                  value={t}
                  checked={form.type === t}
                  onChange={() => set('type', t)}
                  className="accent-emerald-600"
                />
                <span className="capitalize">{t}</span>
              </label>
            ))}
          </div>
        </Field>

        {/* Validation error */}
        {error && <p className="text-xs text-red-500 mb-3">{error}</p>}

        {/* Actions */}
        <div className="flex gap-3 justify-end mt-2">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 text-sm rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-medium transition-colors"
          >
            Add Transaction
          </button>
        </div>
      </div>
    </div>
  );
}

// Reusable form field wrapper
function Field({ label, children }) {
  return (
    <div className="mb-4">
      <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5">
        {label}
      </label>
      {children}
    </div>
  );
}
