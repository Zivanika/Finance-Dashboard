import React from 'react'
import { useApp } from '../context/AppContext'
import { getSummary, fmt } from '../utils/helpers'

export default function SummaryCards() {
  const { transactions } = useApp()
  const { income, expense, balance } = getSummary(transactions)
  const savingsRate = income > 0 ? Math.round(((income - expense) / income) * 100) : 0

  const cards = [
    {
      label: 'Total Balance',
      value: fmt(balance),
      color: 'var(--blue)',
      sub: `${transactions.length} transactions`,
      badge: null,
    },
    {
      label: 'Total Income',
      value: fmt(income),
      color: 'var(--green)',
      sub: 'All time',
      badge: { text: '↑ 12.4%', cls: 'badge-up' },
    },
    {
      label: 'Total Expenses',
      value: fmt(expense),
      color: 'var(--red)',
      sub: 'All time',
      badge: { text: '↑ 8.1%', cls: 'badge-dn' },
    },
    {
      label: 'Savings Rate',
      value: `${savingsRate}%`,
      color: 'var(--purple)',
      sub: 'Of total income',
      badge: savingsRate >= 20 ? { text: '✓ Healthy', cls: 'badge-up' } : { text: 'Improve', cls: 'badge-dn' },
    },
  ]

  return (
    <div className="summary-grid">
      {cards.map(c => (
        <div className="summary-card" key={c.label}>
          <div className="card-label">{c.label}</div>
          <div className="card-value" style={{ color: c.color }}>{c.value}</div>
          <div className="card-sub">
            {c.badge && <span className={`badge ${c.badge.cls}`}>{c.badge.text}</span>}
            {c.sub}
          </div>
        </div>
      ))}
    </div>
  )
}