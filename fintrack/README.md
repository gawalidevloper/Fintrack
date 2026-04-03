# FinTrack — Personal Finance Dashboard

A clean, responsive personal finance dashboard built as a **frontend-only** React project.  
No backend, no authentication — just fast, local-first data management with a polished UI.

---

## Features

### Dashboard Overview
- **Summary cards** — Total Balance, Total Income, Total Expenses with trend indicators
- **Balance trend line chart** — Cumulative net balance plotted month by month
- **Spending breakdown doughnut chart** — Visual breakdown by category with custom legend

### Transactions
- Full transaction table with **Date**, **Description**, **Category**, **Type**, and **Amount**
- **Live search** — filter by description or category as you type
- **Type filter** — show All / Income only / Expense only
- **Sortable columns** — sort by Date or Amount (ascending / descending toggle)
- **Delete transactions** (Admin role only)

### Role-Based UI
| Feature               | Viewer | Admin |
|-----------------------|--------|-------|
| View all data         | ✅     | ✅    |
| Add transactions      | ❌     | ✅    |
| Delete transactions   | ❌     | ✅    |

Click the role badge in the header to switch between **Admin** and **Viewer** modes instantly.

### Insights
- **Top spending category** with total amount
- **Month-over-month comparison** with percentage change
- **Savings rate** as a percentage of income
- **Average monthly expense** across all recorded months
- **Best savings month** — highest net surplus
- **Visual expense breakdown bar** — proportional colour-coded category bar

### Additional
- **Dark mode toggle** — persists via CSS class on `<html>`
- **localStorage persistence** — transactions survive page reloads
- **Reset to demo data** button in the header
- **Empty state handling** — friendly message when no results match filters
- **Fully responsive** — works on mobile, tablet, and desktop
- **Smooth animations** — fade-in modal, hover transitions on cards and rows

---

## Tech Stack

| Layer       | Technology                          |
|-------------|-------------------------------------|
| Framework   | React 18 (functional components + hooks) |
| Styling     | Tailwind CSS v3 (dark mode via `class`) |
| Charts      | Chart.js v4                         |
| Build tool  | Vite 5                              |
| Fonts       | DM Sans + DM Mono (Google Fonts)    |
| Persistence | localStorage (browser-native)       |

---

## Project Structure

```
fintrack/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx            # Header with role switcher + dark mode
│   │   ├── SummaryCards.jsx      # Balance / Income / Expense cards
│   │   ├── LineChart.jsx         # Balance trend (Chart.js line)
│   │   ├── PieChart.jsx          # Spending breakdown (Chart.js doughnut)
│   │   ├── Transactions.jsx      # Table with search / filter / sort
│   │   ├── TransactionModal.jsx  # Add transaction form modal
│   │   └── Insights.jsx          # Analytics cards + category breakdown bar
│   ├── context/
│   │   └── AppContext.jsx        # Global state: transactions, role, dark mode
│   ├── data/
│   │   ├── mockTransactions.js   # 25 sample transactions across 3 months
│   │   └── categories.js        # Category list + colour map
│   ├── pages/
│   │   └── Dashboard.jsx        # Tab navigation + page layout
│   ├── utils/
│   │   └── format.js            # Currency formatter + month labels
│   ├── App.jsx                  # Root component
│   ├── index.jsx                # ReactDOM entry point
│   └── index.css                # Tailwind directives + global styles
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

---

## Setup Instructions

### Prerequisites
- **Node.js** v18 or higher
- **npm** v9 or higher (comes with Node)

### Installation

```bash
# 1. Unzip the project
unzip fintrack.zip
cd fintrack

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open your browser at **http://localhost:5173**

### Build for Production

```bash
npm run build      # outputs to dist/
npm run preview    # preview the production build locally
```

---

## State Management

All state lives in `AppContext` (React Context + `useState`):

| State          | Type       | Description                          |
|----------------|------------|--------------------------------------|
| `transactions` | `Array`    | All transaction records              |
| `role`         | `string`   | `'admin'` or `'viewer'`              |
| `darkMode`     | `boolean`  | Dark/light theme toggle              |

Context exposes: `addTransaction`, `deleteTransaction`, `resetData`, `toggleRole`, `toggleDarkMode`.

---

## Mock Data

25 sample transactions spanning **January–March 2025** across categories:  
Housing · Food · Transport · Entertainment · Health · Shopping · Salary · Freelance · Investment

---

## Customisation

- **Add categories** — edit `src/data/categories.js`
- **Change currency** — update `formatINR()` in `src/utils/format.js`
- **Add more charts** — create a new component in `src/components/` and import it in `Dashboard.jsx`
- **Connect a backend** — replace `localStorage` logic in `AppContext.jsx` with API calls

---

## License

MIT — free to use and modify.
