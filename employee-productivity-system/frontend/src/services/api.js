import axios from 'axios';

// Base URL for your Spring Boot backend
const API_BASE_URL = 'http://localhost:8080/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ==================== EMPLOYEE APIs ====================

export const employeeAPI = {
  // Get all employees
  getAllEmployees: () => api.get('/employees'),

  // Get employee by ID
  getEmployeeById: (id) => api.get(`/employees/${id}`),

  // Create new employee
  createEmployee: (employeeData) => api.post('/employees', employeeData),

  // Update employee
  updateEmployee: (id, employeeData) => api.put(`/employees/${id}`, employeeData),

  // Delete employee
  deleteEmployee: (id) => api.delete(`/employees/${id}`),

  // Get employees by department
  getEmployeesByDepartment: (deptId) => api.get(`/employees/department/${deptId}`),
};

// ==================== ATTENDANCE APIs ====================

export const attendanceAPI = {
  // Get all attendance records
  getAllAttendance: () => api.get('/attendance'),

  // Get attendance by employee ID
  getAttendanceByEmployee: (employeeId) => api.get(`/attendance/employee/${employeeId}`),

  // Clock in
  clockIn: (employeeId) => api.post('/attendance/clock-in', { employeeId }),

  // Clock out
  clockOut: (attendanceId) => api.put(`/attendance/${attendanceId}/clock-out`),

  // Get today's attendance
  getTodayAttendance: () => api.get('/attendance/today'),

  // Get attendance by date range
  getAttendanceByDateRange: (startDate, endDate) =>
    api.get(`/attendance/range?start=${startDate}&end=${endDate}`),
};

// ==================== TASK APIs ====================

export const taskAPI = {
  // Get all tasks
  getAllTasks: () => api.get('/tasks'),

  // Get task by ID
  getTaskById: (id) => api.get(`/tasks/${id}`),

  // Get tasks by employee
  getTasksByEmployee: (employeeId) => api.get(`/tasks/employee/${employeeId}`),

  // Create new task
  createTask: (taskData) => api.post('/tasks', taskData),

  // Update task
  updateTask: (id, taskData) => api.put(`/tasks/${id}`, taskData),

  // Delete task
  deleteTask: (id) => api.delete(`/tasks/${id}`),

  // Update task status
  updateTaskStatus: (id, status) => api.patch(`/tasks/${id}/status`, { status }),
};

// ==================== DEPARTMENT APIs ====================

export const departmentAPI = {
  // Get all departments
  getAllDepartments: () => api.get('/departments'),

  // Get department by ID
  getDepartmentById: (id) => api.get(`/departments/${id}`),

  // Create department
  createDepartment: (deptData) => api.post('/departments', deptData),
};

// ==================== PRODUCTIVITY APIs ====================

export const productivityAPI = {
  // Get employee productivity metrics
  getEmployeeMetrics: (employeeId) => api.get(`/productivity/employee/${employeeId}`),

  // Get department productivity
  getDepartmentMetrics: (deptId) => api.get(`/productivity/department/${deptId}`),

  // Get overall company metrics
  getCompanyMetrics: () => api.get('/productivity/company'),
};

export default api;