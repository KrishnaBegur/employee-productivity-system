import React from 'react';
import { User, Bell, Settings } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h2>Employee Productivity System</h2>
      </div>

      <div className="navbar-right">
        <button className="icon-btn">
          <Bell size={20} />
          <span className="notification-badge">3</span>
        </button>

        <button className="icon-btn">
          <Settings size={20} />
        </button>

        <div className="user-profile">
          <User size={20} />
          <span>John Doe</span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;