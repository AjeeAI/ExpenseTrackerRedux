import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  expenses: [],
  totalBudget: 500000,
};

const expenseSlice = createSlice({
  name: 'expense',
  initialState,
  reducers: {
    addExpense: (state, action) => {
      // Redux Toolkit allows direct mutation!
      state.expenses.push({
        ...action.payload,
        id: Date.now(),
        date: new Date().toISOString(),
      });
    },
    removeExpense: (state, action) => {
      state.expenses = state.expenses.filter((item) => item.id !== action.payload);
    },
    setBudget: (state, action) => {
      state.totalBudget = action.payload;
    },
  },
});

// --- Selectors (Computed Values) ---
// We define them here to keep logic out of components

export const selectExpenses = (state) => state.expense.expenses;
export const selectTotalBudget = (state) => state.expense.totalBudget;

export const selectTotalSpent = (state) => {
  return state.expense.expenses.reduce((total, item) => total + item.amount, 0);
};

export const selectRemainingBudget = (state) => {
  const totalSpent = selectTotalSpent(state);
  return state.expense.totalBudget - totalSpent;
};

// Export actions and reducer
export const { addExpense, removeExpense, setBudget } = expenseSlice.actions;
export default expenseSlice.reducer;