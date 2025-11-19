import React from 'react';
import { useNavigate } from 'react-router-dom';

function LandingPage() {
    const navigate = useNavigate();

    return (
        <div className="landing-container" style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center', 
            height: '100vh', 
            textAlign: 'center' 
        }}>
            <h1>Welcome to Expense Tracker</h1>
            <p>Track your expenses and manage your budget effectively.</p>
            
            <div style={{ marginTop: '20px' }}>
                <button 
                    onClick={() => navigate('/login')} 
                    style={{ padding: '12px 24px', marginRight: '10px', cursor: 'pointer', fontSize: '16px' }}
                >
                    Login
                </button>
                
                <button 
                    onClick={() => navigate('/signup')} 
                    style={{ padding: '12px 24px', cursor: 'pointer', fontSize: '16px' }}
                >
                    Signup
                </button>
            </div>
        </div>
    );
}

export default LandingPage;