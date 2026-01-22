import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { 
  addExpense, 
  removeExpense, 
  setBudget, 
  selectExpenses, 
  selectTotalBudget, 
  selectTotalSpent, 
  selectRemainingBudget 
} from '../store/slices/expenseSlice';

function ExpenseTrackerRedux() {
  // --- Local State for Inputs ---
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [isEditingBudget, setIsEditingBudget] = useState(false);
  const [newBudget, setNewBudget] = useState('');

  // --- Redux Hooks ---
  const dispatch = useDispatch();
  
  // reading state using selectors
  const expenses = useSelector(selectExpenses);
  const totalBudget = useSelector(selectTotalBudget);
  const totalSpent = useSelector(selectTotalSpent);
  const remainingBudget = useSelector(selectRemainingBudget);

  // --- Handlers ---
  const handleAdd = (e) => {
    e.preventDefault();
    if (!description || !amount) return;

    // Dispatch the action with payload
    dispatch(addExpense({
      description,
      amount: parseFloat(amount),
      category,
    }));

    setDescription('');
    setAmount('');
  };

  const handleBudgetUpdate = (e) => {
    e.preventDefault();
    if (newBudget) {
      dispatch(setBudget(parseFloat(newBudget)));
      setIsEditingBudget(false);
    }
  };

  const startEditing = () => {
    setNewBudget(totalBudget);
    setIsEditingBudget(true);
  };

  return (
    <div className="max-w-2xl mx-auto p-6 font-sans">
      <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">
        🇳🇬 Naira Expense Tracker (Redux)
      </h1>

      {/* --- DASHBOARD CARD --- */}
      <div className="bg-green-50 p-6 rounded-xl border border-[#008751] shadow-sm mb-8">
        <div className="flex justify-between items-center mb-4">
          
          {isEditingBudget ? (
            <form onSubmit={handleBudgetUpdate} className="flex gap-2 w-full">
              <input 
                type="number" 
                value={newBudget}
                onChange={(e) => setNewBudget(e.target.value)}
                autoFocus
                className="p-2 border border-gray-300 rounded w-full focus:outline-none focus:border-[#008751]"
              />
              <button type="submit" className="bg-[#008751] text-white px-4 py-2 rounded">Save</button>
              <button type="button" onClick={() => setIsEditingBudget(false)} className="bg-gray-300 text-gray-700 px-3 py-2 rounded">✕</button>
            </form>
          ) : (
            <h3 className="text-lg font-semibold text-gray-800">
              Monthly Budget: <span className="text-[#008751]">₦{totalBudget.toLocaleString()}</span>
            </h3>
          )}

          {!isEditingBudget && (
            <button 
              onClick={startEditing}
              className="text-xs text-[#008751] border border-[#008751] px-3 py-1 rounded hover:bg-[#008751] hover:text-white transition"
            >
              ✎ Edit Budget
            </button>
          )}
        </div>

        <div className="border-t border-green-200 my-4 opacity-50"></div>

        <div className="space-y-2">
          <p className="text-gray-700">
            Total Spent: <strong>₦{totalSpent.toLocaleString()}</strong>
          </p>
          <p className={`${remainingBudget < 0 ? 'text-red-600' : 'text-green-700'}`}>
            Remaining: <strong>₦{remainingBudget.toLocaleString()}</strong>
          </p>
        </div>
      </div>

      {/* --- ADD EXPENSE FORM --- */}
      <form onSubmit={handleAdd} className="grid gap-4 mb-8 bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-700 mb-2">Add New Transaction</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input 
            type="text" 
            placeholder="Description" 
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            className="p-3 border border-gray-300 rounded focus:outline-none focus:border-[#008751] w-full"
          />
          <input 
            type="number" 
            placeholder="Amount (₦)" 
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
            className="p-3 border border-gray-300 rounded focus:outline-none focus:border-[#008751] w-full"
          />
        </div>
        
        <select 
          value={category} 
          onChange={(e) => setCategory(e.target.value)}
          className="p-3 border border-gray-300 rounded focus:outline-none focus:border-[#008751] w-full bg-white"
        >
          <option value="Food">Food</option>
          <option value="Transport">Transport</option>
          <option value="Data/Airtime">Data/Airtime</option>
          <option value="Utilities">Utilities</option>
        </select>
        
        <button type="submit" className="bg-[#008751] text-white p-3 rounded font-bold hover:bg-[#006e42] transition shadow-md">
          Add Expense
        </button>
      </form>

      {/* --- TRANSACTION LIST --- */}
      <div>
        <h3 className="text-xl font-bold text-gray-800 mb-4">Transaction History</h3>
        {expenses.length === 0 ? (
          <p className="text-gray-400 text-center py-8 italic">No expenses recorded yet.</p>
        ) : (
          <ul className="space-y-3">
            {expenses.map((expense) => (
              <li key={expense.id} className="flex justify-between items-center p-4 bg-white border-l-4 border-[#008751] rounded shadow-sm">
                <div>
                  <p className="font-semibold text-gray-800">{expense.description}</p>
                  <p className="text-xs text-gray-500">{expense.category} • {new Date(expense.date).toLocaleDateString()}</p>
                </div>
                <div className="text-right">
                  <span className="block text-red-600 font-bold mb-1">-₦{expense.amount.toLocaleString()}</span>
                  <button 
                    onClick={() => dispatch(removeExpense(expense.id))}
                    className="text-xs text-red-400 hover:text-red-600 underline"
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default ExpenseTrackerRedux;