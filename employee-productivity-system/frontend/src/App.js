import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import EmployeeList from './pages/EmployeeList';
import AttendanceTracker from './pages/AttendanceTracker';
import TaskManager from './pages/TaskManager';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <div className="app-container">
          <Sidebar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/employees" element={<EmployeeList />} />
              <Route path="/attendance" element={<AttendanceTracker />} />
              <Route path="/tasks" element={<TaskManager />} />
              <Route path="/time-logs" element={<TimeLogs />} />
              <Route path="/reports" element={<Reports />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

// Placeholder components for remaining routes
const TimeLogs = () => (
  <div className="page-placeholder">
    <h1>Time Logs</h1>
    <p>Track detailed time spent on tasks</p>
    <div className="card mt-3">
      <h3>Coming Soon</h3>
      <p>This feature is under development.</p>
    </div>
  </div>
);

const Reports = () => (
  <div className="page-placeholder">
    <h1>Reports & Analytics</h1>
    <p>Generate detailed productivity reports</p>
    <div className="card mt-3">
      <h3>Coming Soon</h3>
      <p>This feature is under development.</p>
    </div>
  </div>
);

export default App;