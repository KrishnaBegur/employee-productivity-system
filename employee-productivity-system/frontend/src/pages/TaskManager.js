import React, { useState, useEffect } from 'react';
import { Plus, Search, Edit, Trash2, Clock, AlertCircle } from 'lucide-react';
import { taskAPI, employeeAPI } from '../services/api';
import './TaskManager.css';

const TaskManager = () => {
  const [tasks, setTasks] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [filterPriority, setFilterPriority] = useState('ALL');
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'MEDIUM',
    status: 'TODO',
    employeeId: '',
    dueDate: '',
    estimatedHours: '',
  });

  useEffect(() => {
    fetchTasks();
    fetchEmployees();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await taskAPI.getAllTasks();
      setTasks(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching tasks:', error);
      setLoading(false);
    }
  };

  const fetchEmployees = async () => {
    try {
      const response = await employeeAPI.getAllEmployees();
      setEmployees(response.data);
    } catch (error) {
      console.error('Error fetching employees:', error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingTask) {
        await taskAPI.updateTask(editingTask.id, formData);
      } else {
        await taskAPI.createTask(formData);
      }

      fetchTasks();
      handleCloseModal();
    } catch (error) {
      console.error('Error saving task:', error);
      alert('Error saving task. Please try again.');
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setFormData({
      title: task.title,
      description: task.description,
      priority: task.priority,
      status: task.status,
      employeeId: task.employeeId,
      dueDate: task.dueDate,
      estimatedHours: task.estimatedHours || '',
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await taskAPI.deleteTask(id);
        fetchTasks();
      } catch (error) {
        console.error('Error deleting task:', error);
        alert('Error deleting task. Please try again.');
      }
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      await taskAPI.updateTaskStatus(taskId, newStatus);
      fetchTasks();
    } catch (error) {
      console.error('Error updating task status:', error);
      alert('Error updating task status. Please try again.');
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingTask(null);
    setFormData({
      title: '',
      description: '',
      priority: 'MEDIUM',
      status: 'TODO',
      employeeId: '',
      dueDate: '',
      estimatedHours: '',
    });
  };

  const getPriorityColor = (priority) => {
    const colors = {
      LOW: '#48bb78',
      MEDIUM: '#ed8936',
      HIGH: '#f56565',
      URGENT: '#9f1239',
    };
    return colors[priority] || '#718096';
  };

  const getStatusColor = (status) => {
    const colors = {
      TODO: '#cbd5e0',
      IN_PROGRESS: '#ed8936',
      COMPLETED: '#48bb78',
      ON_HOLD: '#a0aec0',
    };
    return colors[status] || '#718096';
  };

  const isOverdue = (dueDate) => {
    const today = new Date();
    const due = new Date(dueDate);
    return due < today;
  };

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'ALL' || task.status === filterStatus;
    const matchesPriority = filterPriority === 'ALL' || task.priority === filterPriority;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  const taskStats = {
    total: tasks.length,
    todo: tasks.filter(t => t.status === 'TODO').length,
    inProgress: tasks.filter(t => t.status === 'IN_PROGRESS').length,
    completed: tasks.filter(t => t.status === 'COMPLETED').length,
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="task-manager-page">
      <div className="page-header flex-between">
        <div>
          <h1>Task Manager</h1>
          <p>Manage and track all tasks</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={20} />
          Create Task
        </button>
      </div>

      {/* Task Stats */}
      <div className="grid grid-4 mb-3">
        <div className="stat-card-small" style={{ borderLeft: '4px solid #718096' }}>
          <p className="stat-label">Total Tasks</p>
          <h3>{taskStats.total}</h3>
        </div>
        <div className="stat-card-small" style={{ borderLeft: '4px solid #cbd5e0' }}>
          <p className="stat-label">To Do</p>
          <h3>{taskStats.todo}</h3>
        </div>
        <div className="stat-card-small" style={{ borderLeft: '4px solid #ed8936' }}>
          <p className="stat-label">In Progress</p>
          <h3>{taskStats.inProgress}</h3>
        </div>
        <div className="stat-card-small" style={{ borderLeft: '4px solid #48bb78' }}>
          <p className="stat-label">Completed</p>
          <h3>{taskStats.completed}</h3>
        </div>
      </div>

      {/* Filters */}
      <div className="filters-bar">
        <div className="search-bar">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search tasks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <select
          className="form-select"
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="ALL">All Status</option>
          <option value="TODO">To Do</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="COMPLETED">Completed</option>
          <option value="ON_HOLD">On Hold</option>
        </select>

        <select
          className="form-select"
          value={filterPriority}
          onChange={(e) => setFilterPriority(e.target.value)}
        >
          <option value="ALL">All Priority</option>
          <option value="LOW">Low</option>
          <option value="MEDIUM">Medium</option>
          <option value="HIGH">High</option>
          <option value="URGENT">Urgent</option>
        </select>
      </div>

      {/* Tasks Grid */}
      <div className="tasks-grid">
        {filteredTasks.length === 0 ? (
          <div className="empty-state">
            <AlertCircle size={48} />
            <h3>No tasks found</h3>
            <p>Try adjusting your filters or create a new task</p>
          </div>
        ) : (
          filteredTasks.map(task => (
            <div key={task.id} className="task-card">
              <div className="task-header">
                <div className="task-priority" style={{ background: getPriorityColor(task.priority) }}>
                  {task.priority}
                </div>
                <div className="task-actions">
                  <button className="btn-icon btn-edit" onClick={() => handleEdit(task)}>
                    <Edit size={16} />
                  </button>
                  <button className="btn-icon btn-delete" onClick={() => handleDelete(task.id)}>
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              <h3 className="task-title">{task.title}</h3>
              <p className="task-description">{task.description}</p>

              <div className="task-meta">
                <div className="meta-item">
                  <Clock size={14} />
                  <span>{task.dueDate}</span>
                  {isOverdue(task.dueDate) && task.status !== 'COMPLETED' && (
                    <span className="overdue-badge">Overdue</span>
                  )}
                </div>
                <div className="meta-item">
                  <span className="assignee-badge">{task.employeeName || 'Unassigned'}</span>
                </div>
              </div>

              <div className="task-footer">
                <select
                  className="status-select"
                  value={task.status}
                  onChange={(e) => handleStatusChange(task.id, e.target.value)}
                  style={{
                    background: getStatusColor(task.status),
                    color: task.status === 'TODO' || task.status === 'ON_HOLD' ? '#2d3748' : 'white'
                  }}
                >
                  <option value="TODO">To Do</option>
                  <option value="IN_PROGRESS">In Progress</option>
                  <option value="COMPLETED">Completed</option>
                  <option value="ON_HOLD">On Hold</option>
                </select>
                {task.estimatedHours && (
                  <span className="hours-badge">{task.estimatedHours}h estimated</span>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add/Edit Task Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingTask ? 'Edit Task' : 'Create New Task'}</h2>
              <button className="close-btn" onClick={handleCloseModal}>×</button>
            </div>

            <form onSubmit={handleSubmit} className="modal-body">
              <div className="form-group">
                <label className="form-label">Task Title *</label>
                <input
                  type="text"
                  name="title"
                  className="form-input"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter task title"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Description *</label>
                <textarea
                  name="description"
                  className="form-textarea"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter task description"
                  rows="4"
                />
              </div>

              <div className="grid grid-2">
                <div className="form-group">
                  <label className="form-label">Priority *</label>
                  <select
                    name="priority"
                    className="form-select"
                    value={formData.priority}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="LOW">Low</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="HIGH">High</option>
                    <option value="URGENT">Urgent</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Status *</label>
                  <select
                    name="status"
                    className="form-select"
                    value={formData.status}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="TODO">To Do</option>
                    <option value="IN_PROGRESS">In Progress</option>
                    <option value="COMPLETED">Completed</option>
                    <option value="ON_HOLD">On Hold</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Assign To *</label>
                  <select
                    name="employeeId"
                    className="form-select"
                    value={formData.employeeId}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select Employee</option>
                    {employees.map(emp => (
                      <option key={emp.id} value={emp.id}>
                        {emp.firstName} {emp.lastName} ({emp.employeeId})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Due Date *</label>
                  <input
                    type="date"
                    name="dueDate"
                    className="form-input"
                    value={formData.dueDate}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Estimated Hours</label>
                  <input
                    type="number"
                    name="estimatedHours"
                    className="form-input"
                    value={formData.estimatedHours}
                    onChange={handleInputChange}
                    placeholder="e.g., 8"
                    step="0.5"
                    min="0"
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingTask ? 'Update Task' : 'Create Task'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskManager;