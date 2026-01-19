package com.productivity.employee_productivity_system.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class TaskDTO {
    private Long id;
    private String title;
    private String description;
    private String priority;
    private String status;
    private Long employeeId;
    private String employeeName;
    private Long assignedById;
    private String assignedByName;
    private LocalDate dueDate;
    private LocalDateTime completedAt;
    private Double estimatedHours;
    private Double actualHours;
    private LocalDateTime createdAt;
}