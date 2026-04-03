import React, { useState, useMemo } from 'react'
import { useApp } from '../context/AppContext'
import { applyFilters, fmt } from '../utils/helpers'
import { ALL_CATS } from '../data/transactions'
import TransactionModal from './TransactionModal'

const PER_PAGE = 8

export default function TransactionsSection() {
  const { transactions, role, filters, setFilter, deleteTransaction } = useApp()
  const [page, setPage]       = useState(1)
  const [modalOpen, setModal] = useState(false)
  const [editing, setEditing] = useState(null)

  const filtered = useMemo(() => applyFilters(transactions, filters), [transactions, filters])
  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE))
  const safePage   = Math.min(page, totalPages)
  const slice      = filtered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE)

  function openAdd()     { setEditing(null); setModal(true) }
  function openEdit(t)   { setEditing(t);    setModal(true) }
  function handleClose() { setModal(false);  setEditing(null) }

  function handleDelete(id) {
    if (window.confirm('Delete this transaction?')) deleteTransaction(id)
  }

  return (
    <div>
      <div className="sec-header">
        <div className="sec-title">All Transactions</div>
        {role === 'admin' && (
          <button className="btn btn-primary" onClick={openAdd}>+ Add transaction</button>
        )}
      </div>

      <div className="filters-row">
        <select className="filter-select" value={filters.type} onChange={e => { setFilter({ type: e.target.value }); setPage(1) }}>
          <option value="all">All types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select className="filter-select" value={filters.cat} onChange={e => { setFilter({ cat: e.target.value }); setPage(1) }}>
          <option value="all">All categories</option>
          {ALL_CATS.map(c => <option key={c} value={c}>{c}</option>)}
        </select>

        <select className="filter-select" value={filters.sort} onChange={e => { setFilter({ sort: e.target.value }); setPage(1) }}>
          <option value="date-desc">Newest first</option>
          <option value="date-asc">Oldest first</option>
          <option value="amount-desc">Amount: high → low</option>
          <option value="amount-asc">Amount: low → high</option>
        </select>

        <span style={{ fontSize: 12, color: 'var(--text-muted)', marginLeft: 'auto' }}>
          {filtered.length} result{filtered.length !== 1 ? 's' : ''}
        </span>
      </div>

      <div className="table-card">
        {slice.length === 0 ? (
          <div className="empty-state">
            <div style={{ fontSize: 28 }}>🔍</div>
            <p>No transactions match your filters.</p>
          </div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Category</th>
                <th>Type</th>
                <th style={{ textAlign: 'right' }}>Amount</th>
                {role === 'admin' && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {slice.map(t => (
                <tr key={t.id}>
                  <td style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontSize: 12, whiteSpace: 'nowrap' }}>{t.date}</td>
                  <td style={{ fontWeight: 500 }}>{t.desc}</td>
                  <td><span className={`tag tag-${t.cat.replace(/ /g,'')}`}>{t.cat}</span></td>
                  <td><span className={`tag tag-${t.type}`}>{t.type}</span></td>
                  <td style={{ textAlign: 'right' }}>
                    <span className={t.type === 'income' ? 'amount-in' : 'amount-out'}>
                      {t.type === 'income' ? '+' : '−'}{fmt(t.amount)}
                    </span>
                  </td>
                  {role === 'admin' && (
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button className="btn btn-edit" onClick={() => openEdit(t)}>Edit</button>
                        <button className="btn btn-danger-ghost" onClick={() => handleDelete(t.id)}>Del</button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {totalPages > 1 && (
        <div className="pagination">
          <span className="page-info">Page {safePage} of {totalPages}</span>
          <button className="page-btn" onClick={() => setPage(p => p - 1)} disabled={safePage <= 1}>‹</button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
            <button key={p} className={`page-btn${p === safePage ? ' active' : ''}`} onClick={() => setPage(p)}>{p}</button>
          ))}
          <button className="page-btn" onClick={() => setPage(p => p + 1)} disabled={safePage >= totalPages}>›</button>
        </div>
      )}

      <TransactionModal open={modalOpen} onClose={handleClose} editing={editing} />
    </div>
  )
}