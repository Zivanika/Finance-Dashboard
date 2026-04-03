import React, { createContext, useContext, useReducer, useEffect, useState } from 'react'
import { INITIAL_TRANSACTIONS } from '../data/transactions'

const AppContext = createContext(null)

const STORAGE_KEY = 'fintrack_txns'

function loadTransactions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : INITIAL_TRANSACTIONS
  } catch {
    return INITIAL_TRANSACTIONS
  }
}

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_TXN': {
      const next = [...state.transactions, action.payload]
      return { ...state, transactions: next }
    }
    case 'EDIT_TXN': {
      const next = state.transactions.map(t => t.id === action.payload.id ? action.payload : t)
      return { ...state, transactions: next }
    }
    case 'DELETE_TXN': {
      const next = state.transactions.filter(t => t.id !== action.payload)
      return { ...state, transactions: next }
    }
    case 'SET_FILTER':
      return { ...state, filters: { ...state.filters, ...action.payload } }
    case 'SET_ROLE':
      return { ...state, role: action.payload }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, {
    transactions: loadTransactions(),
    role: 'viewer',
    filters: { search: '', period: 'all', type: 'all', cat: 'all', sort: 'date-desc' },
  })

  const [theme, setTheme] = useState(() => localStorage.getItem('fintrack_theme') || 'light')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('fintrack_theme', theme)
  }, [theme])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.transactions))
  }, [state.transactions])

  const addTransaction    = (txn) => dispatch({ type: 'ADD_TXN',    payload: txn })
  const editTransaction   = (txn) => dispatch({ type: 'EDIT_TXN',   payload: txn })
  const deleteTransaction = (id)  => dispatch({ type: 'DELETE_TXN', payload: id  })
  const setFilter         = (f)   => dispatch({ type: 'SET_FILTER',  payload: f   })
  const setRole           = (r)   => dispatch({ type: 'SET_ROLE',    payload: r   })
  const toggleTheme       = ()    => setTheme(t => t === 'light' ? 'dark' : 'light')

  return (
    <AppContext.Provider value={{ ...state, theme, addTransaction, editTransaction, deleteTransaction, setFilter, setRole, toggleTheme }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  return useContext(AppContext)
}