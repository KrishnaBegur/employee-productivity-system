package com.productivity.employee_productivity_system.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.Duration;

@Entity
@Table(name = "attendance")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Attendance {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "employee_id", nullable = false)
    private Employee employee;

    @Column(nullable = false)
    private LocalDate date;

    @Column(nullable = false)
    private LocalDateTime clockIn;

    private LocalDateTime clockOut;

    @Column(length = 20)
    private String status = "PRESENT"; // PRESENT, ABSENT, HALF_DAY, LEAVE

    @Column(length = 500)
    private String notes;

    // Calculated field
    @Transient
    public Long getWorkHoursInMinutes() {
        if (clockOut != null && clockIn != null) {
            return Duration.between(clockIn, clockOut).toMinutes();
        }
        return 0L;
    }

    @Transient
    public Double getWorkHours() {
        return getWorkHoursInMinutes() / 60.0;
    }

    public Attendance(Employee employee, LocalDate date, LocalDateTime clockIn) {
        this.employee = employee;
        this.date = date;
        this.clockIn = clockIn;
    }
}