import React, { useState, useEffect } from 'react';
import { toast, Toaster } from 'react-hot-toast';

// The main, self-contained App component for the expense tracker.
// All components, state, and logic are defined within this single file for simplicity.
export default function App() {
  // --- State Management ---
  const [transactions, setTransactions] = useState([]);
  const [text, setText] = useState('');
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(true);

  // --- Backend API Calls ---

  // Function to fetch all transactions from the backend
  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        setLoading(true);
        const res = await fetch('/api/transactions');
        if (!res.ok) {
          throw new Error('Failed to fetch transactions');
        }
        const data = await res.json();
        setTransactions(data);
      } catch (error) {
        toast.error('Error fetching transactions.');
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchTransactions();
  }, []);

  // Function to add a new transaction to the backend
  const addTransaction = async (e) => {
    e.preventDefault();
    if (!text || amount === '') {
      toast.error('Please add a text and amount.');
      return;
    }

    const newTransaction = {
      text,
      amount: +amount,
    };

    try {
      const res = await fetch('/api/transactions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newTransaction),
      });

      if (!res.ok) {
        throw new Error('Failed to add transaction');
      }

      const data = await res.json();
      setTransactions([data, ...transactions]);
      toast.success('Transaction added successfully!');
      setText('');
      setAmount('');
    } catch (error) {
      toast.error('Error adding transaction.');
      console.error(error);
    }
  };

  // Function to delete a transaction from the backend
  const deleteTransaction = async (id) => {
    try {
      const res = await fetch(`/api/transactions/${id}`, {
        method: 'DELETE',
      });
      if (!res.ok) {
        throw new Error('Failed to delete transaction');
      }

      setTransactions(transactions.filter(transaction => transaction._id !== id));
      toast.success('Transaction deleted!');
    } catch (error) {
      toast.error('Error deleting transaction.');
      console.error(error);
    }
  };

  // --- Calculations ---
  const amounts = transactions.map(transaction => transaction.amount);
  const income = amounts
    .filter(item => item > 0)
    .reduce((acc, item) => (acc += item), 0)
    .toFixed(2);
  const expense = (
    amounts.filter(item => item < 0).reduce((acc, item) => (acc += item), 0) *
    -1
  ).toFixed(2);
  const balance = amounts.reduce((acc, item) => (acc += item), 0).toFixed(2);

  // --- Main UI Components ---
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4 font-sans">
      <Toaster />
      <div className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-lg">
        <h1 className="text-3xl font-extrabold text-center text-gray-800 mb-6">Expense Tracker</h1>

        {/* Balance */}
        <div className="text-center mb-6">
          <h4 className="text-xl text-gray-600 font-semibold">Your Balance</h4>
          <h1 className={`text-4xl font-bold mt-2 ${balance >= 0 ? 'text-green-600' : 'text-red-600'}`}>${balance}</h1>
        </div>
        
        {/* Income & Expense Summary */}
        <div className="flex justify-between bg-gray-50 p-6 rounded-2xl shadow-inner mb-6">
          <div className="text-center">
            <h4 className="text-lg text-gray-600 font-semibold mb-1">Income</h4>
            <p className="text-2xl text-green-500 font-bold">${income}</p>
          </div>
          <div className="w-px bg-gray-300"></div>
          <div className="text-center">
            <h4 className="text-lg text-gray-600 font-semibold mb-1">Expense</h4>
            <p className="text-2xl text-red-500 font-bold">${expense}</p>
          </div>
        </div>
        
        {/* Transaction History */}
        <h3 className="text-xl font-bold text-gray-800 mb-4">History</h3>
        {loading ? (
          <p className="text-center text-gray-500">Loading transactions...</p>
        ) : (
          <ul className="list-none space-y-3 max-h-60 overflow-y-auto mb-6 pr-2">
            {transactions.map(transaction => (
              <li 
                key={transaction._id} 
                className={`flex justify-between items-center bg-gray-50 p-4 rounded-xl shadow-sm border-r-4 ${transaction.amount > 0 ? 'border-green-500' : 'border-red-500'}`}
              >
                <span className="text-gray-700">{transaction.text}</span>
                <div className="flex items-center">
                  <span className={`text-lg font-semibold ml-auto ${transaction.amount > 0 ? 'text-green-500' : 'text-red-500'}`}>
                    {transaction.amount > 0 ? '+' : '-'}${Math.abs(transaction.amount).toFixed(2)}
                  </span>
                  <button 
                    onClick={() => deleteTransaction(transaction._id)}
                    className="ml-3 text-sm text-red-400 hover:text-red-600 transition-colors"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
        
        {/* Add Transaction Form */}
        <h3 className="text-xl font-bold text-gray-800 mb-4">Add new transaction</h3>
        <form onSubmit={addTransaction} className="space-y-4">
          <div className="flex flex-col">
            <label htmlFor="text" className="text-sm text-gray-600 font-medium mb-1">Text</label>
            <input 
              type="text" 
              id="text" 
              value={text} 
              onChange={(e) => setText(e.target.value)} 
              placeholder="Enter text..." 
              className="p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 transition-colors"
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="amount" className="text-sm text-gray-600 font-medium mb-1">
              Amount (negative - expense, positive - income)
            </label>
            <input 
              type="number" 
              id="amount" 
              value={amount} 
              onChange={(e) => setAmount(e.target.value)} 
              placeholder="Enter amount..." 
              className="p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 transition-colors"
            />
          </div>
          <button 
            type="submit" 
            className="w-full bg-blue-600 text-white font-semibold py-3 rounded-xl hover:bg-blue-700 transition-colors shadow-md"
          >
            Add transaction
          </button>
        </form>
      </div>
    </div>
  );
}
