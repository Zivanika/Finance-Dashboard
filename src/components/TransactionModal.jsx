import React, { useState, useEffect } from 'react'
import { useApp } from '../context/AppContext'
import { EXPENSE_CATS, INCOME_CATS } from '../data/transactions'
import { nextId } from '../utils/helpers'

export default function TransactionModal({ open, onClose, editing }) {
  const { transactions, addTransaction, editTransaction } = useApp()

  const [form, setForm] = useState({ desc: '', amount: '', date: '', type: 'expense', cat: EXPENSE_CATS[0] })

  useEffect(() => {
    if (editing) {
      setForm({ ...editing, amount: String(editing.amount) })
    } else {
      setForm({ desc: '', amount: '', date: new Date().toISOString().slice(0, 10), type: 'expense', cat: EXPENSE_CATS[0] })
    }
  }, [editing, open])

  const cats = form.type === 'expense' ? EXPENSE_CATS : INCOME_CATS

  function set(field, val) {
    setForm(f => {
      const next = { ...f, [field]: val }
      if (field === 'type') next.cat = (val === 'expense' ? EXPENSE_CATS : INCOME_CATS)[0]
      return next
    })
  }

  function handleSave() {
    if (!form.desc.trim() || !form.amount || !form.date) return alert('Please fill all fields.')
    const amount = parseFloat(form.amount)
    if (isNaN(amount) || amount <= 0) return alert('Enter a valid amount.')

    if (editing) {
      editTransaction({ ...form, amount, id: editing.id })
    } else {
      addTransaction({ ...form, amount, id: nextId(transactions) })
    }
    onClose()
  }

  if (!open) return null

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <h3>{editing ? 'Edit transaction' : 'Add transaction'}</h3>

        <div className="form-group">
          <label>Description</label>
          <input type="text" placeholder="e.g. Grocery shopping" value={form.desc} onChange={e => set('desc', e.target.value)} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div className="form-group">
            <label>Amount (₹)</label>
            <input type="number" placeholder="0.00" min="0" step="0.01" value={form.amount} onChange={e => set('amount', e.target.value)} />
          </div>
          <div className="form-group">
            <label>Date</label>
            <input type="date" value={form.date} onChange={e => set('date', e.target.value)} />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div className="form-group">
            <label>Type</label>
            <select value={form.type} onChange={e => set('type', e.target.value)}>
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </div>
          <div className="form-group">
            <label>Category</label>
            <select value={form.cat} onChange={e => set('cat', e.target.value)}>
              {cats.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>

        <div className="modal-actions">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSave}>
            {editing ? 'Update' : 'Add transaction'}
          </button>
        </div>
      </div>
    </div>
  )
}