export const EXPENSE_CATS = ['Food', 'Shopping', 'Bills', 'Transport', 'Health', 'Entertainment']
export const INCOME_CATS  = ['Salary', 'Investment', 'Freelance', 'Other']
export const ALL_CATS     = [...EXPENSE_CATS, ...INCOME_CATS]

export const CAT_COLORS = {
  Food:          '#d4921a',
  Bills:         '#2176ae',
  Health:        '#2d8a56',
  Transport:     '#7c5cbf',
  Shopping:      '#c4547e',
  Entertainment: '#534ab7',
  Salary:        '#1a7a4a',
  Investment:    '#0f6e56',
  Freelance:     '#b94040',
  Other:         '#888780',
}

export const INITIAL_TRANSACTIONS = [
  { id:  1, date: '2024-01-05', desc: 'Monthly salary',       cat: 'Salary',        type: 'income',  amount: 85000 },
  { id:  2, date: '2024-01-08', desc: 'Grocery store',        cat: 'Food',          type: 'expense', amount: 3200  },
  { id:  3, date: '2024-01-10', desc: 'Electricity bill',     cat: 'Bills',         type: 'expense', amount: 2100  },
  { id:  4, date: '2024-01-12', desc: 'Metro card recharge',  cat: 'Transport',     type: 'expense', amount: 500   },
  { id:  5, date: '2024-01-15', desc: 'Health checkup',       cat: 'Health',        type: 'expense', amount: 1800  },
  { id:  6, date: '2024-01-18', desc: 'Amazon order',         cat: 'Shopping',      type: 'expense', amount: 4500  },
  { id:  7, date: '2024-01-22', desc: 'OTT subscriptions',    cat: 'Entertainment', type: 'expense', amount: 900   },
  { id:  8, date: '2024-01-28', desc: 'Mutual fund SIP',      cat: 'Investment',    type: 'income',  amount: 10000 },
  { id:  9, date: '2024-02-05', desc: 'Monthly salary',       cat: 'Salary',        type: 'income',  amount: 85000 },
  { id: 10, date: '2024-02-09', desc: 'Restaurant outing',    cat: 'Food',          type: 'expense', amount: 2800  },
  { id: 11, date: '2024-02-11', desc: 'Internet bill',        cat: 'Bills',         type: 'expense', amount: 1200  },
  { id: 12, date: '2024-02-14', desc: 'Valentine dinner',     cat: 'Food',          type: 'expense', amount: 3500  },
  { id: 13, date: '2024-02-16', desc: 'Freelance project',    cat: 'Freelance',     type: 'income',  amount: 15000 },
  { id: 14, date: '2024-02-20', desc: 'Gym membership',       cat: 'Health',        type: 'expense', amount: 2500  },
  { id: 15, date: '2024-02-24', desc: 'Online shopping',      cat: 'Shopping',      type: 'expense', amount: 6200  },
  { id: 16, date: '2024-02-27', desc: 'Cab rides',            cat: 'Transport',     type: 'expense', amount: 1200  },
  { id: 17, date: '2024-03-05', desc: 'Monthly salary',       cat: 'Salary',        type: 'income',  amount: 85000 },
  { id: 18, date: '2024-03-07', desc: 'Grocery store',        cat: 'Food',          type: 'expense', amount: 3600  },
  { id: 19, date: '2024-03-10', desc: 'Electricity bill',     cat: 'Bills',         type: 'expense', amount: 2400  },
  { id: 20, date: '2024-03-13', desc: 'Movie tickets',        cat: 'Entertainment', type: 'expense', amount: 1400  },
  { id: 21, date: '2024-03-17', desc: 'Medical expenses',     cat: 'Health',        type: 'expense', amount: 5000  },
  { id: 22, date: '2024-03-20', desc: 'Clothing haul',        cat: 'Shopping',      type: 'expense', amount: 8000  },
  { id: 23, date: '2024-03-25', desc: 'Dividend received',    cat: 'Investment',    type: 'income',  amount: 3500  },
  { id: 24, date: '2024-03-28', desc: 'Fuel expenses',        cat: 'Transport',     type: 'expense', amount: 2000  },
  { id: 25, date: '2024-04-05', desc: 'Monthly salary',       cat: 'Salary',        type: 'income',  amount: 85000 },
  { id: 26, date: '2024-04-07', desc: 'Grocery store',        cat: 'Food',          type: 'expense', amount: 3000  },
  { id: 27, date: '2024-04-10', desc: 'Mobile bill',          cat: 'Bills',         type: 'expense', amount: 799   },
  { id: 28, date: '2024-04-14', desc: 'Freelance work',       cat: 'Freelance',     type: 'income',  amount: 20000 },
  { id: 29, date: '2024-04-18', desc: 'Shoes & accessories',  cat: 'Shopping',      type: 'expense', amount: 5500  },
  { id: 30, date: '2024-04-22', desc: 'Doctor visit',         cat: 'Health',        type: 'expense', amount: 800   },
]