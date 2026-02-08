import React from 'react';
import './landingpage.css'
function LandingPage({ userEmail, onLogout }) {

  const userName = userEmail ? userEmail.split('@')[0] : "User";

  return (
    <div className="landing-page">
      <nav className="navbar">
        <div className="logo">ViteApp</div>
        <div className="nav-links">
          <span>Home</span>
          <span>Settings</span>
          <button onClick={onLogout} className="nav-logout">Logout</button>
        </div>
      </nav>

      <div className="hero-section">
        <div className="confirmation-card">
          <div className="success-check">✓</div>
          <div className="status-tag">Session Active</div>
          <h1>Welcome, <span className="user-highlight">{userName}</span>!</h1>
          <p>You have successfully logged into your account. This is your private landing page dashboard.</p>
          
          <div className="stats-container">
            <div className="stat-item">
              <h4>Last Login</h4>
              <p>Just now</p>
            </div>
            <div className="stat-item">
              <h4>Account Status</h4>
              <p>Verified</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;