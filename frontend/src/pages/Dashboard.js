import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const Dashboard = ({ expenses, incomeAmt, expenseAmt }) => {
  
  // --- 1. Calculate Balance ---
  const balance = incomeAmt - expenseAmt;

  // --- 2. Calculate Stats (Daily & Monthly) ---
  const currentMonth = new Date().getMonth(); // 0-11
  const currentYear = new Date().getFullYear();
  const todayDate = new Date().toDateString();

  const monthlyExpenses = expenses.filter(item => {
    const itemDate = new Date(item.createdAt || Date.now()); // Fallback to now if no date
    return (
      item.amount < 0 && // Only expenses
      itemDate.getMonth() === currentMonth &&
      itemDate.getFullYear() === currentYear
    );
  });

  const dailyExpenses = expenses.filter(item => {
    const itemDate = new Date(item.createdAt || Date.now());
    return item.amount < 0 && itemDate.toDateString() === todayDate;
  });

  const totalMonthlySpend = monthlyExpenses.reduce((acc, item) => acc + Math.abs(item.amount), 0);
  const totalDailySpend = dailyExpenses.reduce((acc, item) => acc + Math.abs(item.amount), 0);

  // --- 3. Chart Data ---
  // Graph 1: Income vs Expense
  const dataDoughnut = {
    labels: ['Income', 'Expense'],
    datasets: [
      {
        data: [incomeAmt, expenseAmt],
        backgroundColor: ['#2ecc71', '#e74c3c'], // Green & Red
        hoverOffset: 4,
      },
    ],
  };

  // Graph 2: Last 5 Transactions
  const last5 = expenses.slice(-5); // Get last 5 items
  const dataBar = {
    labels: last5.map(item => item.text), // X-Axis: Description
    datasets: [
      {
        label: 'Amount',
        data: last5.map(item => Math.abs(item.amount)), // Y-Axis: Amount
        backgroundColor: last5.map(item => item.amount > 0 ? '#2ecc71' : '#e74c3c'),
      },
    ],
  };

  return (
    <div className="dashboard-container" style={{ padding: '20px' }}>
      
      {/* Top Cards */}
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '20px', marginBottom: '30px', flexWrap: 'wrap' }}>
        
        <div className="card-box" style={cardStyle}>
          <h3>Total Balance</h3>
          <h2 style={{ color: balance >= 0 ? '#2ecc71' : '#e74c3c' }}>₹{balance}</h2>
        </div>

        <div className="card-box" style={cardStyle}>
          <h3>Spent Today</h3>
          <h2>₹{totalDailySpend}</h2>
        </div>

        <div className="card-box" style={cardStyle}>
          <h3>Spent This Month</h3>
          <h2>₹{totalMonthlySpend}</h2>
        </div>
      </div>

      {/* Charts Section */}
      <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', justifyContent: 'center' }}>
        
        <div style={{ width: '400px', background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
          <h3 style={{textAlign: 'center'}}>Income vs Expense</h3>
          <Doughnut data={dataDoughnut} />
        </div>

        <div style={{ width: '600px', background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
          <h3 style={{textAlign: 'center'}}>Recent Transactions</h3>
          <Bar data={dataBar} options={{ responsive: true }} />
        </div>

      </div>
    </div>
  );
};

// Simple CSS style object for cards
const cardStyle = {
  flex: 1,
  minWidth: '200px',
  background: '#f9f9f9',
  padding: '20px',
  borderRadius: '12px',
  boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
  textAlign: 'center'
};

export default Dashboard;