package com.productivity.employee_productivity_system.repository;

import com.productivity. employee_productivity_system.entity.TimeLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface TimeLogRepository extends JpaRepository<TimeLog, Long> {
    List<TimeLog> findByEmployeeId(Long employeeId);
    List<TimeLog> findByTaskId(Long taskId);
    List<TimeLog> findByDate(LocalDate date);

    @Query("SELECT t FROM TimeLog t WHERE t.employee.id = ?1 AND t.date BETWEEN ?2 AND ?3")
    List<TimeLog> findByEmployeeAndDateRange(Long employeeId, LocalDate startDate, LocalDate endDate);

    @Query("SELECT SUM(t.hoursSpent) FROM TimeLog t WHERE t.employee.id = ?1")
    Double getTotalHoursByEmployee(Long employeeId);

    @Query("SELECT SUM(t.hoursSpent) FROM TimeLog t WHERE t.task.id = ?1")
    Double getTotalHoursByTask(Long taskId);
}
