import React, { useState } from 'react';

const ExpenseTable = ({ expenses, deleteExpens, updateExpense }) => {
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  const [editAmount, setEditAmount] = useState('');
  const [editType, setEditType] = useState('income');

  const startEditing = (expense) => {
    setEditingId(expense._id);
    setEditText(expense.text);
    setEditAmount(Math.abs(expense.amount));
    setEditType(expense.amount > 0 ? 'income' : 'expense');
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditText('');
    setEditAmount('');
    setEditType('income');
  };
const saveEditing = () => {
    // 1. Convert input to a number
    let finalAmount = Number(editAmount);

    // 2. Check the dropdown value (assuming you have a state called 'editType')
    // If user selected "Expense", force the number to be negative
    if (editType === 'Expense') {
        finalAmount = -Math.abs(finalAmount); // Ensures it is negative
    } else {
        finalAmount = Math.abs(finalAmount);  // Ensures it is positive
    }

    // 3. Send to backend
    updateExpense(editingId, { 
        text: editText, 
        amount: finalAmount 
    });
    
    cancelEditing();
};
  return (
    <div style={{ marginTop: '20px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
        {expenses.map((expense) => (
          <div
            key={expense._id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '10px 15px',
              borderRadius: '8px',
              backgroundColor: expense.amount > 0 ? '#e8f8f5' : '#fdecea',
            }}
          >
            {editingId === expense._id ? (
              <>
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  style={{ flex: 2, marginRight: '10px', padding: '5px', borderRadius: '4px' }}
                />
                <input
                  type="number"
                  value={editAmount}
                  onChange={(e) => setEditAmount(e.target.value)}
                  style={{ width: '100px', marginRight: '10px', padding: '5px', borderRadius: '4px' }}
                />
                <select
                  value={editType}
                  onChange={(e) => setEditType(e.target.value)}
                  style={{ marginRight: '10px', padding: '5px', borderRadius: '4px' }}
                >
                  <option value="income">Income</option>
                  <option value="expense">Expense</option>
                </select>
                <button
                  onClick={saveEditing}
                  style={{
                    marginRight: '5px',
                    padding: '5px 10px',
                    backgroundColor: '#2ecc71',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                  }}
                >
                  Save
                </button>
                <button
                  onClick={cancelEditing}
                  style={{
                    padding: '5px 10px',
                    backgroundColor: '#e74c3c',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                  }}
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <div style={{ flex: 2 }}>
                  <strong>{expense.text}</strong>
                  <div style={{ color: expense.amount > 0 ? '#27ae60' : '#c0392b' }}>
                    ₹{expense.amount}
                  </div>
                </div>
                <div>
                  <button
                    onClick={() => startEditing(expense)}
                    style={{
                      marginRight: '5px',
                      padding: '5px 10px',
                      borderRadius: '4px',
                      cursor: 'pointer',
                    }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteExpens(expense._id)}
                    style={{
                      padding: '5px 10px',
                      borderRadius: '4px',
                      cursor: 'pointer',
                    }}
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExpenseTable;
