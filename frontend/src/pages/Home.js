import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { APIUrl, handleError, handleSuccess } from '../utils';
import { ToastContainer } from 'react-toastify';
import ExpenseTable from './ExpenseTable';
import ExpenseDetails from './ExpenseDetails';
import ExpenseForm from './ExpenseForm';
import Dashboard from './Dashboard'; // <--- 1. IMPORT THE DASHBOARD COMPONENT

function Home() {
    const [loggedInUser, setLoggedInUser] = useState('');
    const [expenses, setExpenses] = useState([]);
    const [incomeAmt, setIncomeAmt] = useState(0);
    const [expenseAmt, setExpenseAmt] = useState(0);
    
    // State to switch between Dashboard and Tracker
    const [activeView, setActiveView] = useState('dashboard'); 

    const navigate = useNavigate();

    useEffect(() => {
        setLoggedInUser(localStorage.getItem('loggedInUser'));
    }, []);

    const handleLogout = (e) => {
        localStorage.removeItem('token');
        localStorage.removeItem('loggedInUser');
        handleSuccess('User Loggedout');
        setTimeout(() => {
            navigate('/login');
        }, 1000);
    };

    // Calculate Totals (This logic runs whenever expenses change)
    useEffect(() => {
        const amounts = expenses.map((item) => item.amount);
        const income = amounts
            .filter((item) => item > 0)
            .reduce((acc, item) => (acc += item), 0);
        const exp =
            amounts
                .filter((item) => item < 0)
                .reduce((acc, item) => (acc += item), 0) * -1;
        setIncomeAmt(income);
        setExpenseAmt(exp);
    }, [expenses]);

    const fetchExpenses = useCallback(async () => {
        try {
            const url = `${APIUrl}/expenses`;
            const headers = {
                headers: {
                    Authorization: localStorage.getItem('token'),
                },
            };
            const response = await fetch(url, headers);
            if (response.status === 403) {
                localStorage.removeItem('token');
                navigate('/login');
                return;
            }
            const result = await response.json();
            setExpenses(result.data);
        } catch (err) {
            handleError(err);
        }
    }, [navigate]);

    const deleteExpens = async (id) => {
        try {
            const url = `${APIUrl}/expenses/${id}`;
            const headers = {
                headers: {
                    Authorization: localStorage.getItem('token'),
                },
                method: 'DELETE',
            };
            const response = await fetch(url, headers);
            if (response.status === 403) {
                localStorage.removeItem('token');
                navigate('/login');
                return;
            }
            const result = await response.json();
            handleSuccess(result?.message);
            setExpenses(result.data); 
        } catch (err) {
            handleError(err);
        }
    };

    const updateExpense = async (id, updatedData) => {
        try {
            const url = `${APIUrl}/expenses/${id}`;
            const headers = {
                headers: {
                    Authorization: localStorage.getItem('token'),
                    'Content-Type': 'application/json',
                },
                method: 'PUT',
                body: JSON.stringify(updatedData),
            };
            const response = await fetch(url, headers);
            if (response.status === 403) {
                localStorage.removeItem('token');
                navigate('/login');
                return;
            }
            const result = await response.json();
            handleSuccess(result?.message);
            fetchExpenses();
        } catch (err) {
            handleError(err);
        }
    };

    const addTransaction = async (data) => {
        try {
            const url = `${APIUrl}/expenses`;
            const headers = {
                headers: {
                    Authorization: localStorage.getItem('token'),
                    'Content-Type': 'application/json',
                },
                method: 'POST',
                body: JSON.stringify(data),
            };
            const response = await fetch(url, headers);
            if (response.status === 403) {
                localStorage.removeItem('token');
                navigate('/login');
                return;
            }
            const result = await response.json();
            handleSuccess(result?.message);
            setExpenses(result.data);
        } catch (err) {
            handleError(err);
        }
    };

    useEffect(() => {
        fetchExpenses();
    }, [fetchExpenses]);

    return (
        <div>
            {/* --- Header Section --- */}
            <div className="user-section" style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', alignItems: 'center' }}>
                <h1>Welcome {loggedInUser}</h1>
                <button onClick={handleLogout}>Logout</button>
            </div>

            {/* --- Navigation Bar --- */}
            <div style={{ display: 'flex', gap: '10px', padding: '10px 20px', background: '#f4f4f4', marginBottom: '20px', borderBottom: '1px solid #ddd' }}>
                <button 
                    onClick={() => setActiveView('dashboard')}
                    style={{ 
                        padding: '10px 20px', 
                        backgroundColor: activeView === 'dashboard' ? '#6f42c1' : 'transparent', // Purple if active, clear if not
                        color: activeView === 'dashboard' ? 'white' : 'black',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: 'pointer',
                        fontWeight: 'bold'
                    }}
                >
                    Dashboard
                </button>
                <button 
                    onClick={() => setActiveView('tracker')}
                    style={{ 
                        padding: '10px 20px', 
                        backgroundColor: activeView === 'tracker' ? '#6f42c1' : 'transparent',
                        color: activeView === 'tracker' ? 'white' : 'black',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: 'pointer',
                        fontWeight: 'bold'
                    }}
                >
                    Expense Tracker
                </button>
            </div>

            {/* --- VIEW 1: DASHBOARD --- */}
            {activeView === 'dashboard' && (
                // 2. Pass the calculated data to the Dashboard component
                <Dashboard 
                    expenses={expenses} 
                    incomeAmt={incomeAmt} 
                    expenseAmt={expenseAmt} 
                />
            )}

            {/* --- VIEW 2: TRACKER --- */}
            {activeView === 'tracker' && (
                <div style={{ padding: '0 20px' }}>
                    {/* Small summary bar specifically for the tracker view */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', padding: '10px', background: '#fff', borderRadius: '5px', border: '1px solid #eee' }}>
                        <span style={{ color: '#2ecc71', fontWeight: 'bold' }}>Income: ₹{incomeAmt}</span>
                        <span style={{ color: '#e74c3c', fontWeight: 'bold' }}>Expense: ₹{expenseAmt}</span>
                    </div>
                    
                    <ExpenseForm addTransaction={addTransaction} />
                    
                    <ExpenseTable
                        expenses={expenses}
                        deleteExpens={deleteExpens}
                        updateExpense={updateExpense}
                    />
                </div>
            )}

            <ToastContainer />
        </div>
    );
}

export default Home;