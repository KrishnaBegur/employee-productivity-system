package com.productivity.employee_productivity_system.entity;


import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "task")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Task {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 255)
    private String title;

    @Column(length = 2000)
    private String description;

    @Column(nullable = false, length = 20)
    private String priority = "MEDIUM"; // LOW, MEDIUM, HIGH, URGENT

    @Column(nullable = false, length = 20)
    private String status = "TODO"; // TODO, IN_PROGRESS, COMPLETED, ON_HOLD

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "employee_id", nullable = false)
    private Employee employee;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "assigned_by")
    private Employee assignedBy;

    @Column(nullable = false)
    private LocalDate dueDate;

    private LocalDateTime completedAt;

    @Column(precision = 5, scale = 2)
    private Double estimatedHours;

    @Column(precision = 5, scale = 2)
    private Double actualHours;

    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    private LocalDateTime updatedAt;

    public Task(String title, String description, String priority,
                Employee employee, LocalDate dueDate) {
        this.title = title;
        this.description = description;
        this.priority = priority;
        this.employee = employee;
        this.dueDate = dueDate;
    }

    public Task() {

    }
}
