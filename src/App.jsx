import React, { useState } from 'react'
import { AppProvider } from './context/AppContext'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import OverviewSection from './components/OverviewSection'
import TransactionsSection from './components/TransactionsSection'
import InsightsSection from './components/InsightsSection'

function Dashboard() {
  const [page, setPage] = useState('overview')

  return (
    <div className="shell">
      <Sidebar page={page} setPage={setPage} />
      <div className="main">
        <Topbar page={page} />
        <div className="content">
          {page === 'overview'     && <OverviewSection />}
          {page === 'transactions' && <TransactionsSection />}
          {page === 'insights'     && <InsightsSection />}
        </div>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <AppProvider>
      <Dashboard />
    </AppProvider>
  )
}