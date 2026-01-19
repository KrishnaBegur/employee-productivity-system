package com.productivity.employee_productivity_system.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "time_log")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class TimeLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "employee_id", nullable = false)
    private Employee employee;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "task_id")
    private Task task;

    @Column(nullable = false)
    private LocalDate date;

    @Column(nullable = false)
    private LocalDateTime startTime;

    private LocalDateTime endTime;

    @Column(nullable = false, precision = 5, scale = 2)
    private Double hoursSpent;

    @Column(length = 1000)
    private String activity;

    @CreationTimestamp
    private LocalDateTime loggedAt;

    public TimeLog(Employee employee, Task task, LocalDate date,
                   Double hoursSpent, String activity) {
        this.employee = employee;
        this.task = task;
        this.date = date;
        this.hoursSpent = hoursSpent;
        this.activity = activity;
        this.startTime = LocalDateTime.now();
    }
}