import React from 'react'
import { useApp } from '../context/AppContext'
import { getSummary, getCatExpenses, getMonthlyData, getMonthLabel, fmt } from '../utils/helpers'
import { CAT_COLORS } from '../data/transactions'

export default function InsightsSection() {
  const { transactions } = useApp()

  const { income, expense } = getSummary(transactions)
  const catExpenses  = getCatExpenses(transactions)
  const topCat       = catExpenses[0]
  const savingsRate  = income > 0 ? Math.round(((income - expense) / income) * 100) : 0
  const avgMonthly   = transactions.length ? Math.round(expense / Math.max(1, Object.keys(getMonthlyData(transactions)).length)) : 0
  const maxExpense   = transactions.filter(t => t.type === 'expense').sort((a, b) => b.amount - a.amount)[0]
  const totalTxns    = transactions.length
  const monthly      = getMonthlyData(transactions)
  const monthKeys    = Object.keys(monthly).sort()

  let trendText = '—'
  let trendColor = 'var(--text-primary)'
  if (monthKeys.length >= 2) {
    const diff = monthly[monthKeys.at(-1)].expense - monthly[monthKeys.at(-2)].expense
    trendText  = (diff > 0 ? '↑ ' : '↓ ') + fmt(Math.abs(diff)) + ' vs prev month'
    trendColor = diff > 0 ? 'var(--red)' : 'var(--green)'
  }

  const insights = [
    { icon: '🏆', bg: 'var(--amber-bg)', label: 'Highest spending category', value: topCat ? topCat[0] : '—', sub: topCat ? fmt(topCat[1]) + ' total' : '' },
    { icon: '📊', bg: 'var(--blue-bg)',  label: 'Avg monthly expense',        value: fmt(avgMonthly),          sub: `over ${monthKeys.length} months` },
    { icon: '💰', bg: 'var(--green-bg)', label: 'Savings rate',               value: `${savingsRate}%`,         sub: fmt(income - expense) + ' saved total' },
    { icon: '📈', bg: 'var(--red-bg)',   label: 'Expense trend',               value: trendText,                 sub: 'Month-over-month', valueColor: trendColor },
    { icon: '🔄', bg: 'var(--purple-bg)',label: 'Total transactions',          value: String(totalTxns),        sub: `${transactions.filter(t=>t.type==='income').length} income · ${transactions.filter(t=>t.type==='expense').length} expense` },
    { icon: '⚡', bg: 'var(--green-bg)', label: 'Highest single expense',      value: maxExpense ? fmt(maxExpense.amount) : '—', sub: maxExpense?.desc || '' },
  ]

  const maxVal = catExpenses[0]?.[1] || 1

  return (
    <div>
      <div className="sec-title" style={{ marginBottom: '1rem' }}>Spending insights</div>

      <div className="insight-grid">
        {insights.map(ins => (
          <div className="insight-card" key={ins.label}>
            <div className="insight-icon" style={{ background: ins.bg }}>{ins.icon}</div>
            <div className="insight-label">{ins.label}</div>
            <div className="insight-value" style={ins.valueColor ? { color: ins.valueColor, fontSize: 15 } : {}}>{ins.value}</div>
            <div className="insight-sub">{ins.sub}</div>
          </div>
        ))}
      </div>

      <div className="charts-row">
        <div className="chart-card">
          <div className="chart-title">Top spending categories</div>
          {catExpenses.slice(0, 7).map(([cat, val]) => (
            <div className="bar-row" key={cat}>
              <div className="bar-lbl">{cat}</div>
              <div className="bar-track">
                <div className="bar-fill" style={{ width: `${Math.round((val / maxVal) * 100)}%`, background: CAT_COLORS[cat] || '#888' }} />
              </div>
              <div className="bar-val">{fmt(val)}</div>
            </div>
          ))}
          {catExpenses.length === 0 && <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>No expense data.</p>}
        </div>

        <div className="chart-card">
          <div className="chart-title">Month-over-month comparison</div>
          <table className="monthly-tbl">
            <thead>
              <tr>
                <th>Month</th>
                <th style={{ textAlign: 'right' }}>Income</th>
                <th style={{ textAlign: 'right' }}>Expenses</th>
                <th style={{ textAlign: 'right' }}>Net</th>
              </tr>
            </thead>
            <tbody>
              {monthKeys.map(m => {
                const d   = monthly[m]
                const net = d.income - d.expense
                return (
                  <tr key={m}>
                    <td style={{ fontSize: 12 }}>{getMonthLabel(m)}</td>
                    <td style={{ textAlign: 'right', color: 'var(--green)', fontFamily: 'var(--font-mono)', fontSize: 12 }}>{fmt(d.income)}</td>
                    <td style={{ textAlign: 'right', color: 'var(--red)',   fontFamily: 'var(--font-mono)', fontSize: 12 }}>{fmt(d.expense)}</td>
                    <td style={{ textAlign: 'right', color: net >= 0 ? 'var(--green)' : 'var(--red)', fontWeight: 500, fontFamily: 'var(--font-mono)', fontSize: 12 }}>
                      {net >= 0 ? '+' : '−'}{fmt(Math.abs(net))}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}