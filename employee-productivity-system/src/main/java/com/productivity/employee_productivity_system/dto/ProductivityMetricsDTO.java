package com.productivity.employee_productivity_system.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProductivityMetricsDTO {
    private Long employeeId;
    private String employeeName;
    private Long totalTasksAssigned;
    private Long tasksCompleted;
    private Long tasksPending;
    private Double completionRate; // percentage
    private Double totalHoursLogged;
    private Double averageHoursPerTask;
    private Long presentDays;
    private Long absentDays;
    private Double attendanceRate; // percentage
}
