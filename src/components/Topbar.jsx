import React from 'react'
import { useApp } from '../context/AppContext'

const PAGE_TITLES = {
  overview:     'Overview',
  transactions: 'Transactions',
  insights:     'Insights',
}

export default function Topbar({ page }) {
  const { role, filters, setFilter, toggleTheme, theme } = useApp()

  return (
    <header className="topbar">
      <div className="topbar-title">{PAGE_TITLES[page]}</div>

      <div className="topbar-right">
        <div className="search-wrap">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
            <circle cx="6.5" cy="6.5" r="4.5"/><path d="M10.5 10.5l3 3"/>
          </svg>
          <input
            type="text"
            placeholder="Search transactions…"
            value={filters.search}
            onChange={e => setFilter({ search: e.target.value })}
          />
        </div>

        <select className="filter-select" value={filters.period} onChange={e => setFilter({ period: e.target.value })}>
          <option value="all">All time</option>
          <option value="2024-01">Jan 2024</option>
          <option value="2024-02">Feb 2024</option>
          <option value="2024-03">Mar 2024</option>
          <option value="2024-04">Apr 2024</option>
        </select>

        <span
          className={`badge ${role === 'admin' ? 'badge-amber' : 'badge-blue'}`}
          style={{ fontSize: 12, padding: '3px 9px' }}
        >
          {role === 'admin' ? '⚡ Admin' : '👁 Viewer'}
        </span>

        <button className="theme-toggle" onClick={toggleTheme} title="Toggle dark mode">
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </div>
    </header>
  )
}