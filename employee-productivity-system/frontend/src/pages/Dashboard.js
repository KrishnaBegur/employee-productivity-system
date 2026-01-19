import React, { useState, useEffect } from 'react';
import { Users, ClipboardCheck, ListChecks, TrendingUp, Clock } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Card from '../components/Card';
import { employeeAPI, attendanceAPI, taskAPI, productivityAPI } from '../services/api';
import './Dashboard.css';

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalEmployees: 0,
    presentToday: 0,
    totalTasks: 0,
    completedTasks: 0,
  });

  const [attendanceData, setAttendanceData] = useState([]);
  const [taskStatusData, setTaskStatusData] = useState([]);
  const [productivityTrend, setProductivityTrend] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      // Fetch all required data
      const [employees, attendance, tasks] = await Promise.all([
        employeeAPI.getAllEmployees(),
        attendanceAPI.getTodayAttendance(),
        taskAPI.getAllTasks(),
      ]);

      // Calculate stats
      setStats({
        totalEmployees: employees.data.length,
        presentToday: attendance.data.filter(a => a.status === 'PRESENT').length,
        totalTasks: tasks.data.length,
        completedTasks: tasks.data.filter(t => t.status === 'COMPLETED').length,
      });

      // Prepare attendance chart data (last 7 days)
      const last7Days = getLast7Days();
      setAttendanceData(last7Days);

      // Prepare task status pie chart data
      const tasksByStatus = {
        TODO: tasks.data.filter(t => t.status === 'TODO').length,
        IN_PROGRESS: tasks.data.filter(t => t.status === 'IN_PROGRESS').length,
        COMPLETED: tasks.data.filter(t => t.status === 'COMPLETED').length,
        ON_HOLD: tasks.data.filter(t => t.status === 'ON_HOLD').length,
      };

      setTaskStatusData([
        { name: 'To Do', value: tasksByStatus.TODO, color: '#f56565' },
        { name: 'In Progress', value: tasksByStatus.IN_PROGRESS, color: '#ed8936' },
        { name: 'Completed', value: tasksByStatus.COMPLETED, color: '#48bb78' },
        { name: 'On Hold', value: tasksByStatus.ON_HOLD, color: '#cbd5e0' },
      ]);

      // Productivity trend (mock data - replace with actual API)
      setProductivityTrend([
        { month: 'Jan', productivity: 75 },
        { month: 'Feb', productivity: 78 },
        { month: 'Mar', productivity: 82 },
        { month: 'Apr', productivity: 85 },
        { month: 'May', productivity: 88 },
        { month: 'Jun', productivity: 90 },
      ]);

      setLoading(false);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setLoading(false);
    }
  };

  const getLast7Days = () => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      days.push({
        day: date.toLocaleDateString('en-US', { weekday: 'short' }),
        present: Math.floor(Math.random() * 50) + 30, // Mock data
        absent: Math.floor(Math.random() * 10),
      });
    }
    return days;
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <h1>Dashboard</h1>
        <p>Welcome back! Here's what's happening today.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-4">
        <Card
          title="Total Employees"
          value={stats.totalEmployees}
          icon={Users}
          color="#667eea"
          trend={{ type: 'up', value: '+5%' }}
        />
        <Card
          title="Present Today"
          value={stats.presentToday}
          icon={ClipboardCheck}
          color="#48bb78"
          trend={{ type: 'up', value: '+2%' }}
        />
        <Card
          title="Active Tasks"
          value={stats.totalTasks - stats.completedTasks}
          icon={ListChecks}
          color="#ed8936"
          trend={{ type: 'down', value: '-3%' }}
        />
        <Card
          title="Completed Tasks"
          value={stats.completedTasks}
          icon={TrendingUp}
          color="#38b2ac"
          trend={{ type: 'up', value: '+12%' }}
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-2 mt-3">
        {/* Attendance Trend */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Attendance Trend (Last 7 Days)</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={attendanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="present" fill="#48bb78" name="Present" />
              <Bar dataKey="absent" fill="#f56565" name="Absent" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Task Status Distribution */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Task Status Distribution</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={taskStatusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {taskStatusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Productivity Trend */}
      <div className="card mt-3">
        <div className="card-header">
          <h3 className="card-title">Productivity Trend</h3>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={productivityTrend}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="productivity"
              stroke="#667eea"
              strokeWidth={3}
              dot={{ fill: '#667eea', r: 6 }}
              activeDot={{ r: 8 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Recent Activities */}
      <div className="card mt-3">
        <div className="card-header">
          <h3 className="card-title">Recent Activities</h3>
        </div>
        <div className="activity-list">
          <div className="activity-item">
            <div className="activity-icon" style={{ background: '#48bb7820', color: '#48bb78' }}>
              <ClipboardCheck size={20} />
            </div>
            <div className="activity-content">
              <p className="activity-title">John Doe clocked in</p>
              <p className="activity-time">5 minutes ago</p>
            </div>
          </div>

          <div className="activity-item">
            <div className="activity-icon" style={{ background: '#667eea20', color: '#667eea' }}>
              <ListChecks size={20} />
            </div>
            <div className="activity-content">
              <p className="activity-title">Task "Update Dashboard UI" completed</p>
              <p className="activity-time">15 minutes ago</p>
            </div>
          </div>

          <div className="activity-item">
            <div className="activity-icon" style={{ background: '#ed893620', color: '#ed8936' }}>
              <Users size={20} />
            </div>
            <div className="activity-content">
              <p className="activity-title">New employee added: Jane Smith</p>
              <p className="activity-time">1 hour ago</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;