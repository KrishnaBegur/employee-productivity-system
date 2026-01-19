package com.productivity.employee_productivity_system.config;


import com.productivity.employee_productivity_system.entity.*;
import com.productivity.employee_productivity_system.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Component
public class DataSeeder implements CommandLineRunner {

    @Autowired
    private DepartmentRepository departmentRepository;

    @Autowired
    private EmployeeRepository employeeRepository;

    @Autowired
    private AttendanceRepository attendanceRepository;

    @Autowired
    private TaskRepository taskRepository;

    @Override
    public void run(String... args) throws Exception {
        // Check if data already exists
        if (departmentRepository.count() > 0) {
            System.out.println("Database already seeded. Skipping...");
            return;
        }

        System.out.println("Seeding database with sample data...");

        // Create Departments
        Department engineering = new Department("Engineering", "Software Development Team");
        Department hr = new Department("Human Resources", "HR and Recruitment");
        Department finance = new Department("Finance", "Finance and Accounting");
        Department marketing = new Department("Marketing", "Marketing and Sales");

        departmentRepository.save(engineering);
        departmentRepository.save(hr);
        departmentRepository.save(finance);
        departmentRepository.save(marketing);

        // Create Employees
        Employee emp1 = new Employee("EMP001", "John", "Doe", "john.doe@company.com",
                "+1234567890", "Software Engineer", engineering);
        emp1.setRole("EMPLOYEE");

        Employee emp2 = new Employee("EMP002", "Jane", "Smith", "jane.smith@company.com",
                "+1234567891", "Senior Developer", engineering);
        emp2.setRole("EMPLOYEE");

        Employee emp3 = new Employee("EMP003", "Robert", "Johnson", "robert.j@company.com",
                "+1234567892", "Team Lead", engineering);
        emp3.setRole("MANAGER");
        Employee emp4 = new Employee("EMP004", "Sarah", "Williams", "sarah.w@company.com",
                "+1234567893", "HR Manager", hr);
        emp4.setRole("MANAGER");

        Employee emp5 = new Employee("EMP005", "Michael", "Brown", "michael.b@company.com",
                "+1234567894", "Marketing Specialist", marketing);
        emp5.setRole("EMPLOYEE");

        employeeRepository.save(emp1);
        employeeRepository.save(emp2);
        employeeRepository.save(emp3);
        employeeRepository.save(emp4);
        employeeRepository.save(emp5);

        // Create Attendance Records (Today)
        LocalDate today = LocalDate.now();

        Attendance att1 = new Attendance(emp1, today, LocalDateTime.now().minusHours(4));
        Attendance att2 = new Attendance(emp2, today, LocalDateTime.now().minusHours(5));
        att2.setClockOut(LocalDateTime.now().minusMinutes(30));

        Attendance att3 = new Attendance(emp3, today, LocalDateTime.now().minusHours(6));

        attendanceRepository.save(att1);
        attendanceRepository.save(att2);
        attendanceRepository.save(att3);

        // Create Tasks
        Task task1 = new Task("Implement User Authentication",
                "Add JWT-based authentication to the API",
                "HIGH", emp1, LocalDate.now().plusDays(7));
        task1.setStatus("IN_PROGRESS");
        task1.setEstimatedHours(16.0);
        task1.setAssignedBy(emp3);

        Task task2 = new Task("Fix Dashboard Bug",
                "Resolve the data loading issue in dashboard",
                "URGENT", emp2, LocalDate.now().plusDays(2));
        task2.setStatus("TODO");
        task2.setEstimatedHours(4.0);
        task2.setAssignedBy(emp3);

        Task task3 = new Task("Write API Documentation",
                "Document all REST API endpoints",
                "MEDIUM", emp1, LocalDate.now().plusDays(14));
        task3.setStatus("TODO");
        task3.setEstimatedHours(8.0);
        task3.setAssignedBy(emp3);

        Task task4 = new Task("Update Employee Handbook",
                "Add new company policies to handbook",
                "LOW", emp4, LocalDate.now().plusDays(30));
        task4.setStatus("TODO");
        task4.setEstimatedHours(6.0);

        Task task5 = new Task("Prepare Marketing Campaign",
                "Create Q2 marketing campaign strategy",
                "HIGH", emp5, LocalDate.now().plusDays(10));
        task5.setStatus("IN_PROGRESS");
        task5.setEstimatedHours(20.0);

        taskRepository.save(task1);
        taskRepository.save(task2);
        taskRepository.save(task3);
        taskRepository.save(task4);
        taskRepository.save(task5);

        System.out.println("Database seeded successfully!");
        System.out.println("Sample credentials:");
        System.out.println("- john.doe@company.com (Software Engineer)");
        System.out.println("- robert.j@company.com (Team Lead/Manager)");
    }
}
