package com.productivity.employee_productivity_system.repository;

import com.productivity.employee_productivity_system.entity.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface EmployeeRepository extends JpaRepository<Employee, Long> {
    Optional<Employee> findByEmployeeId(String employeeId);
    Optional<Employee> findByEmail(String email);
    List<Employee> findByDepartmentId(Long departmentId);
    List<Employee> findByIsActive(Boolean isActive);

    @Query("SELECT e FROM Employee e WHERE e.department.id = ?1 AND e.isActive = true")
    List<Employee> findActiveEmployeesByDepartment(Long departmentId);

    boolean existsByEmployeeId(String employeeId);
    boolean existsByEmail(String email);
}
