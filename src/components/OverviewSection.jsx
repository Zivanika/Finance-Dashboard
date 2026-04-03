import React from 'react'
import SummaryCards from './SummaryCards'
import { TrendChart, DonutChart, BarChart } from './Charts'

export default function OverviewSection() {
  return (
    <div>
      <SummaryCards />

      <div className="charts-row">
        <div className="chart-card">
          <div className="chart-title">Balance trend — monthly</div>
          <div style={{ position: 'relative', height: 220 }}>
            <TrendChart />
          </div>
        </div>
        <div className="chart-card">
          <div className="chart-title">Spending by category</div>
          <DonutChart />
        </div>
      </div>

      <div className="chart-card chart-full">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
          <div className="chart-title" style={{ marginBottom: 0 }}>Income vs Expenses — monthly</div>
        </div>
        <BarChart />
      </div>
    </div>
  )
}