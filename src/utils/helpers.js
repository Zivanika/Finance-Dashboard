export function fmt(amount) {
    return '₹' + Math.abs(amount).toLocaleString('en-IN')
  }
  
  export function fmtK(amount) {
    return amount >= 1000 ? '₹' + Math.round(amount / 1000) + 'k' : fmt(amount)
  }
  
  export function getMonthLabel(yyyymm) {
    const [y, m] = yyyymm.split('-')
    return ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][+m - 1] + ' ' + y.slice(2)
  }
  
  export function getMonthlyData(transactions) {
    const months = {}
    transactions.forEach(t => {
      const m = t.date.slice(0, 7)
      if (!months[m]) months[m] = { income: 0, expense: 0 }
      if (t.type === 'income') months[m].income  += t.amount
      else                     months[m].expense += t.amount
    })
    return months
  }
  
  export function getSummary(transactions) {
    const income  = transactions.filter(t => t.type === 'income').reduce((a, t) => a + t.amount, 0)
    const expense = transactions.filter(t => t.type === 'expense').reduce((a, t) => a + t.amount, 0)
    return { income, expense, balance: income - expense }
  }
  
  export function getCatExpenses(transactions) {
    const map = {}
    transactions.filter(t => t.type === 'expense').forEach(t => {
      map[t.cat] = (map[t.cat] || 0) + t.amount
    })
    return Object.entries(map).sort((a, b) => b[1] - a[1])
  }
  
  export function applyFilters(transactions, filters) {
    let txns = [...transactions]
  
    if (filters.search) {
      const q = filters.search.toLowerCase()
      txns = txns.filter(t => t.desc.toLowerCase().includes(q) || t.cat.toLowerCase().includes(q))
    }
    if (filters.period !== 'all') txns = txns.filter(t => t.date.startsWith(filters.period))
    if (filters.type   !== 'all') txns = txns.filter(t => t.type === filters.type)
    if (filters.cat    !== 'all') txns = txns.filter(t => t.cat  === filters.cat)
  
    switch (filters.sort) {
      case 'date-asc':    txns.sort((a, b) => a.date.localeCompare(b.date));   break
      case 'date-desc':   txns.sort((a, b) => b.date.localeCompare(a.date));   break
      case 'amount-asc':  txns.sort((a, b) => a.amount - b.amount);            break
      case 'amount-desc': txns.sort((a, b) => b.amount - a.amount);            break
    }
    return txns
  }
  
  export function nextId(transactions) {
    return transactions.length ? Math.max(...transactions.map(t => t.id)) + 1 : 1
  }