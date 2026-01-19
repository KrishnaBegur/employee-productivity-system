package com.productivity.employee_productivity_system.repository;


import com.productivity.employee_productivity_system.entity.Attendance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface AttendanceRepository extends JpaRepository<Attendance, Long> {
    List<Attendance> findByEmployeeId(Long employeeId);
    List<Attendance> findByDate(LocalDate date);

    Optional<Attendance> findByEmployeeIdAndDate(Long employeeId, LocalDate date);

    @Query("SELECT a FROM Attendance a WHERE a.employee.id = ?1 AND a.date BETWEEN ?2 AND ?3")
    List<Attendance> findByEmployeeAndDateRange(Long employeeId, LocalDate startDate, LocalDate endDate);

    @Query("SELECT a FROM Attendance a WHERE a.date BETWEEN ?1 AND ?2")
    List<Attendance> findByDateRange(LocalDate startDate, LocalDate endDate);

    @Query("SELECT COUNT(a) FROM Attendance a WHERE a.employee.id = ?1 AND a.status = 'PRESENT'")
    Long countPresentDays(Long employeeId);
}
