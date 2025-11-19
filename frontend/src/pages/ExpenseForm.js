import React, { useState } from 'react';
import { handleError } from '../utils';

function ExpenseForm({ addTransaction }) {
  const [expenseInfo, setExpenseInfo] = useState({
    amount: '',
    text: '',
    type: 'income' // 'income' or 'expense'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setExpenseInfo((prev) => ({ ...prev, [name]: value }));
  };

  const addExpenses = (e) => {
    e.preventDefault();
    const { amount, text, type } = expenseInfo;

    if (!amount || !text) {
      handleError('Please add transaction details');
      return;
    }

    // Convert amount to negative if it's an expense
    const transaction = {
      ...expenseInfo,
      amount: type === 'expense' ? -Math.abs(Number(amount)) : Math.abs(Number(amount)),
    };

    addTransaction(transaction);
    setExpenseInfo({ amount: '', text: '', type: 'income' });
  };

  return (
    <div className='container'>
      <h1>Expense Tracker</h1>
      <form onSubmit={addExpenses}>
        <div>
          <label htmlFor='text'>Transaction Detail</label>
          <input
            onChange={handleChange}
            type='text'
            name='text'
            placeholder='Enter transaction detail...'
            value={expenseInfo.text}
          />
        </div>

        <div>
          <label htmlFor='amount'>Amount</label>
          <input
            onChange={handleChange}
            type='number'
            name='amount'
            placeholder='Enter amount...'
            value={expenseInfo.amount}
          />
        </div>

        <div>
          <label>
            <input
              type='radio'
              name='type'
              value='income'
              checked={expenseInfo.type === 'income'}
              onChange={handleChange}
            />
            Income
          </label>

          <label style={{ marginLeft: '10px' }}>
            <input
              type='radio'
              name='type'
              value='expense'
              checked={expenseInfo.type === 'expense'}
              onChange={handleChange}
            />
            Expense
          </label>
        </div>

        <button type='submit'>Add Transaction</button>
      </form>
    </div>
  );
}

export default ExpenseForm;
