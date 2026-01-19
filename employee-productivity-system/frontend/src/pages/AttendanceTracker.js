import React, { useState, useEffect } from 'react';
import { Clock, CheckCircle, XCircle, Calendar } from 'lucide-react';
import { attendanceAPI, employeeAPI } from '../services/api';
import './AttendanceTracker.css';

const AttendanceTracker = () => {
  const [employees, setEmployees] = useState([]);
  const [todayAttendance, setTodayAttendance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split('T')[0]
  );
  const [stats, setStats] = useState({ present: 0, absent: 0, total: 0 });

  useEffect(() => {
    fetchData();
  }, [selectedDate]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [employeesRes, attendanceRes] = await Promise.all([
        employeeAPI.getAllEmployees(),
        attendanceAPI.getTodayAttendance(),
      ]);

      setEmployees(employeesRes.data);
      setTodayAttendance(attendanceRes.data);

      const present = attendanceRes.data.filter(
        (a) => a.status === 'PRESENT'
      ).length;
      const total = employeesRes.data.length;
      const absent = total - present;

      setStats({ present, absent, total });
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  const handleClockIn = async (employeeId) => {
    await attendanceAPI.clockIn(employeeId);
    fetchData();
  };

  const handleClockOut = async (attendanceId) => {
    await attendanceAPI.clockOut(attendanceId);
    fetchData();
  };

  const getAttendanceStatus = (employeeId) =>
    todayAttendance.find((a) => a.employeeId === employeeId);

  const formatTime = (datetime) =>
    datetime
      ? new Date(datetime).toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        })
      : '-';

  const calculateWorkHours = (inTime, outTime) => {
    if (!inTime || !outTime) return '-';
    const diff = new Date(outTime) - new Date(inTime);
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    return `${h}h ${m}m`;
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="attendance-page">
      <h1>Attendance Tracker</h1>

      {/* STATS */}
      <div className="grid grid-3">
        <div className="stat-card">
          <CheckCircle />
          <h3>Present</h3>
          <p>{stats.present}</p>
        </div>

        <div className="stat-card">
          <XCircle />
          <h3>Absent</h3>
          <p>{stats.absent}</p>
        </div>

        <div className="stat-card">
          <Clock />
          <h3>Attendance %</h3>
          <p>
            {stats.total > 0
              ? ((stats.present / stats.total) * 100).toFixed(1)
              : 0}
            %
          </p>
        </div>
      </div>

      {/* TABLE */}
      <table className="table">
        <thead>
          <tr>
            <th>Employee ID</th>
            <th>Name</th>
            <th>Department</th>
            <th>Clock In</th>
            <th>Clock Out</th>
            <th>Work Hours</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((emp) => {
            const attendance = getAttendanceStatus(emp.id);

            return (
              <tr key={emp.id}>
                <td>{emp.employeeId}</td>
                <td>{emp.firstName} {emp.lastName}</td>
                <td>{emp.departmentName || 'N/A'}</td>
                <td>{formatTime(attendance?.clockIn)}</td>
                <td>{formatTime(attendance?.clockOut)}</td>
                <td>
                  {calculateWorkHours(
                    attendance?.clockIn,
                    attendance?.clockOut
                  )}
                </td>
                <td>
                  {attendance
                    ? attendance.clockOut
                      ? 'Completed'
                      : 'Working'
                    : 'Absent'}
                </td>
                <td>
                  {!attendance ? (
                    <button onClick={() => handleClockIn(emp.id)}>
                      Clock In
                    </button>
                  ) : !attendance.clockOut ? (
                    <button onClick={() => handleClockOut(attendance.id)}>
                      Clock Out
                    </button>
                  ) : (
                    'Done'
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default AttendanceTracker;
