import React from 'react'
import { useApp } from '../context/AppContext'

const ICON_OVERVIEW = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
    <rect x="1" y="1" width="6" height="6" rx="1.2"/>
    <rect x="9" y="1" width="6" height="6" rx="1.2"/>
    <rect x="1" y="9" width="6" height="6" rx="1.2"/>
    <rect x="9" y="9" width="6" height="6" rx="1.2"/>
  </svg>
)
const ICON_TXN = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M2 4h12M2 8h8M2 12h10"/>
  </svg>
)
const ICON_INSIGHTS = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M2 12l3-4 3 2 3-5 3 2"/>
  </svg>
)

const NAV = [
  { id: 'overview',     label: 'Overview',     icon: ICON_OVERVIEW  },
  { id: 'transactions', label: 'Transactions', icon: ICON_TXN       },
  { id: 'insights',     label: 'Insights',     icon: ICON_INSIGHTS  },
]

export default function Sidebar({ page, setPage }) {
  const { role, setRole } = useApp()

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">Fin<span>Track</span></div>

      <div className="sidebar-section-label">Menu</div>
      {NAV.map(n => (
        <div
          key={n.id}
          className={`nav-item${page === n.id ? ' active' : ''}`}
          onClick={() => setPage(n.id)}
        >
          {n.icon}
          {n.label}
        </div>
      ))}

      <div className="sidebar-footer">
        <div>
          <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.07em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 6 }}>Role</div>
          <select className="select-sm" value={role} onChange={e => setRole(e.target.value)} style={{ width: '100%' }}>
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        {role === 'admin' && (
          <div className="role-banner">
            <span>⚡</span> Admin mode
          </div>
        )}
      </div>
    </aside>
  )
}