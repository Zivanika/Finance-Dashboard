import React, { useEffect, useRef } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  LineController,
  BarController,
  DoughnutController,
  Tooltip,
  Filler,
} from 'chart.js'
import { useApp } from '../context/AppContext'
import { getMonthlyData, getMonthLabel, fmtK } from '../utils/helpers'
import { CAT_COLORS as COLORS } from '../data/transactions'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  LineController,
  BarController,
  DoughnutController,
  Tooltip,
  Filler,
)

function useChart(ref, config, deps) {
  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return

    const existing = ChartJS.getChart(canvas)
    if (existing) existing.destroy()

    const ctx = canvas.getContext('2d')
    const chart = new ChartJS(ctx, config)
    return () => {
      chart.destroy()
    }
  }, deps)
}

export function TrendChart() {
  const { transactions } = useApp()
  const ref = useRef()

  const monthly = getMonthlyData(transactions)
  const keys    = Object.keys(monthly).sort()
  const labels  = keys.map(getMonthLabel)
  let running   = 0
  const data    = keys.map(k => { running += (monthly[k].income - monthly[k].expense); return running })

  useChart(ref, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        label: 'Balance',
        data,
        borderColor: '#0f4c81',
        backgroundColor: 'rgba(15,76,129,0.07)',
        tension: 0.4,
        fill: true,
        pointRadius: 4,
        pointBackgroundColor: '#0f4c81',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false }, tooltip: { callbacks: { label: ctx => ' ₹' + ctx.raw.toLocaleString('en-IN') } } },
      scales: {
        y: { ticks: { callback: v => fmtK(v), font: { size: 11 } }, grid: { color: 'rgba(128,128,128,0.1)' } },
        x: { ticks: { font: { size: 11 } }, grid: { display: false } },
      },
    },
  }, [transactions])

  return <canvas ref={ref} />
}

export function DonutChart() {
  const { transactions } = useApp()
  const ref = useRef()

  const catExpenses = {}
  transactions.filter(t => t.type === 'expense').forEach(t => {
    catExpenses[t.cat] = (catExpenses[t.cat] || 0) + t.amount
  })
  const entries = Object.entries(catExpenses).sort((a, b) => b[1] - a[1]).slice(0, 6)
  const colors  = entries.map(([c]) => COLORS[c] || '#888')

  useChart(ref, {
    type: 'doughnut',
    data: {
      labels: entries.map(([c]) => c),
      datasets: [{ data: entries.map(([, v]) => v), backgroundColor: colors, borderWidth: 3, borderColor: 'transparent', hoverBorderColor: '#fff' }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: ctx => ' ' + ctx.label + ': ₹' + ctx.raw.toLocaleString('en-IN') } },
      },
      cutout: '65%',
    },
  }, [transactions])

  return (
    <div>
      <div className="legend">
        {entries.map(([c], i) => (
          <span key={c} className="legend-item">
            <span className="legend-dot" style={{ background: colors[i] }} />
            {c}
          </span>
        ))}
      </div>
      <div style={{ position: 'relative', height: 180 }}>
        <canvas ref={ref} />
      </div>
    </div>
  )
}

export function BarChart() {
  const { transactions } = useApp()
  const ref = useRef()

  const monthly = getMonthlyData(transactions)
  const keys    = Object.keys(monthly).sort()
  const labels  = keys.map(getMonthLabel)

  useChart(ref, {
    type: 'bar',
    data: {
      labels,
      datasets: [
        { label: 'Income',   data: keys.map(k => monthly[k].income),  backgroundColor: 'rgba(26,122,74,0.72)',  borderRadius: 4 },
        { label: 'Expenses', data: keys.map(k => monthly[k].expense), backgroundColor: 'rgba(185,64,64,0.72)', borderRadius: 4 },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: ctx => ' ' + ctx.dataset.label + ': ₹' + ctx.raw.toLocaleString('en-IN') } },
      },
      scales: {
        y: { ticks: { callback: v => fmtK(v), font: { size: 11 } }, grid: { color: 'rgba(128,128,128,0.1)' } },
        x: { ticks: { font: { size: 11 }, autoSkip: false }, grid: { display: false } },
      },
    },
  }, [transactions])

  return (
    <div>
      <div className="legend" style={{ marginBottom: 10 }}>
        <span className="legend-item"><span className="legend-dot" style={{ background: '#1a7a4a' }} />Income</span>
        <span className="legend-item"><span className="legend-dot" style={{ background: '#b94040' }} />Expenses</span>
      </div>
      <div style={{ position: 'relative', height: 200 }}>
        <canvas ref={ref} />
      </div>
    </div>
  )
}