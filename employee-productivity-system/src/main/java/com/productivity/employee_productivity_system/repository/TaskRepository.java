package com.productivity.employee_productivity_system.repository;

import com.productivity.employee_productivity_system.entity.Task;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface TaskRepository extends JpaRepository<Task, Long> {
    List<Task> findByEmployeeId(Long employeeId);
    List<Task> findByStatus(String status);
    List<Task> findByPriority(String priority);

    @Query("SELECT t FROM Task t WHERE t.employee.id = ?1 AND t.status = ?2")
    List<Task> findByEmployeeAndStatus(Long employeeId, String status);

    @Query("SELECT t FROM Task t WHERE t.dueDate BETWEEN ?1 AND ?2")
    List<Task> findTasksByDueDateRange(LocalDate startDate, LocalDate endDate);

    @Query("SELECT COUNT(t) FROM Task t WHERE t.employee.id = ?1 AND t.status = 'COMPLETED'")
    Long countCompletedTasks(Long employeeId);

    @Query("SELECT COUNT(t) FROM Task t WHERE t.employee.id = ?1 AND t.status = 'TODO'")
    Long countPendingTasks(Long employeeId);
}
