# FinTrack — Finance Dashboard

A clean, interactive personal finance dashboard built with React + Vite. Track income, expenses, and spending patterns with a role-based UI and dark mode support.

---

## Live Demo

> After running locally, open [http://localhost:5173](http://localhost:5173)

---

## Features

### Dashboard Overview
- Summary cards showing Total Balance, Income, Expenses, and Savings Rate
- Line chart for monthly balance trend
- Donut chart for spending breakdown by category
- Grouped bar chart comparing income vs expenses month-over-month

### Transactions
- Full transaction table with Date, Description, Category, Type, and Amount
- Search by description or category (global search in topbar)
- Filter by type (income / expense), category, and time period
- Sort by date or amount (ascending / descending)
- Pagination — 8 transactions per page
- Admin-only: Add, Edit, and Delete transactions via modal form

### Insights
- 6 insight cards: highest spending category, average monthly expense, savings rate, expense trend, total transaction count, highest single expense
- Horizontal bar chart for top spending categories
- Month-over-month comparison table (income, expenses, net)

### Role-Based UI
- **Viewer** — read-only access, no add/edit/delete controls visible
- **Admin** — full access including Add Transaction button, Edit and Delete buttons per row
- Switch roles using the dropdown in the sidebar; no login required (frontend simulation)

### Dark Mode
- Toggle between light and dark themes using the moon/sun button in the topbar
- Theme preference is saved to localStorage and persists across sessions

### Data Persistence
- All transactions are saved to localStorage
- Adding, editing, or deleting transactions persists across page refreshes
- Falls back to built-in mock data on first load

---

## Tech Stack

| Tool | Purpose |
|---|---|
| React 18 | UI framework |
| Vite 5 | Build tool and dev server |
| Chart.js + react-chartjs-2 | Charts (line, donut, bar) |
| React Context + useReducer | Global state management |
| localStorage | Data persistence |
| CSS custom properties | Theming and dark mode |

---

## Project Structure

```
finance-dashboard/
├── index.html
├── package.json
├── vite.config.js
├── README.md
│
└── src/
    ├── main.jsx                    # App entry point
    ├── App.jsx                     # Root component, page routing
    ├── index.css                   # Global styles, design tokens, dark mode
    │
    ├── context/
    │   └── AppContext.jsx          # Global state: transactions, role, filters, theme
    │
    ├── data/
    │   └── transactions.js         # Mock data, category lists, color map
    │
    ├── utils/
    │   └── helpers.js              # fmt, getSummary, applyFilters, getMonthlyData
    │
    └── components/
        ├── Sidebar.jsx             # Navigation links + role switcher
        ├── Topbar.jsx              # Search, period filter, theme toggle
        ├── SummaryCards.jsx        # 4 summary metric cards
        ├── Charts.jsx              # TrendChart, DonutChart, BarChart
        ├── OverviewSection.jsx     # Overview page layout
        ├── TransactionsSection.jsx # Table, filters, pagination
        ├── TransactionModal.jsx    # Add / edit modal form
        └── InsightsSection.jsx     # Insight cards, category bars, monthly table
```

---

## Getting Started

### Prerequisites

- Node.js 18 or above
- npm 9 or above

### Installation

```bash
# 1. Clone or download the project
git clone https://github.com/Zivanika/finance-dashboard.git
cd finance-dashboard

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production

```bash
npm run build
npm run preview
```

---

## State Management Approach

Global state is managed using React's built-in `useReducer` hook wrapped in a Context provider (`AppContext.jsx`). This avoids adding an external library like Redux or Zustand while keeping all state logic in one predictable place.

**State shape:**
```js
{
  transactions: [...],   // array of transaction objects
  role: 'viewer',        // 'viewer' | 'admin'
  filters: {
    search: '',
    period: 'all',
    type: 'all',
    cat: 'all',
    sort: 'date-desc',
  }
}
```

**Why this approach:**
- All mutations go through a single `dispatch` call, making changes easy to trace
- Filters are stored globally so search/period in the topbar affects the transactions page seamlessly
- Side effects (localStorage sync, theme application) are handled in `useEffect` hooks inside the provider, keeping components clean

---

## Role-Based UI

Roles are simulated entirely on the frontend. There is no authentication or backend.

| Feature | Viewer | Admin |
|---|---|---|
| View dashboard | ✓ | ✓ |
| View transactions | ✓ | ✓ |
| View insights | ✓ | ✓ |
| Add transaction | ✗ | ✓ |
| Edit transaction | ✗ | ✓ |
| Delete transaction | ✗ | ✓ |

Switch roles using the **Role** dropdown at the bottom of the sidebar. Switching to Admin shows an amber "Admin mode" banner and enables action buttons throughout the UI.

---

## Design Decisions

- **DM Sans + DM Mono** — DM Sans is clean and highly readable at small sizes; DM Mono is used for numeric values (amounts, dates) to keep columns visually aligned.
- **CSS custom properties for theming** — all colors are defined as variables on `:root` and overridden under `[data-theme="dark"]`, making dark mode a pure CSS concern with zero JS overhead per render.
- **No external UI library** — all components are hand-written to keep the bundle small and demonstrate CSS proficiency.
- **Chart.js over D3** — Chart.js covers all three required chart types with a simpler API, appropriate for a dashboard of this scale.
- **Filtering in JS, not re-fetching** — since data is static/local, `applyFilters()` in `helpers.js` runs synchronously on every render, keeping the UI instant with no loading states needed.

---

## Assumptions Made

- Currency is Indian Rupees (₹) since the demo data reflects Indian salary/expense ranges.
- "Time-based visualization" is fulfilled by the monthly balance trend line chart.
- "Categorical visualization" is fulfilled by the category donut chart.
- Role switching does not require a password or confirmation — this is a UI demo, not a security implementation.
- Mock data covers January–April 2024. The period filter in the topbar reflects these months.

---

## Possible Enhancements

- CSV / JSON export of filtered transactions
- Recharts or Visx for more customizable chart animations
- React Router for deep-linkable pages
- Zustand if state grows more complex
- Mock API using MSW (Mock Service Worker) to simulate network requests
- Date range picker instead of month dropdown

---

## Author

Built as part of a frontend internship assignment.
