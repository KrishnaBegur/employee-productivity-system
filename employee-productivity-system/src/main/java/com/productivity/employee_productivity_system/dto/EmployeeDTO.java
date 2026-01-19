package com.productivity.employee_productivity_system.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class EmployeeDTO {
    private Long id;
    private String employeeId;
    private String firstName;
    private String lastName;
    private String email;
    private String phone;
    private String designation;
    private String role;
    private Boolean isActive;
    private Long departmentId;
    private String departmentName;

    public String getFullName() {
        return firstName + " " + lastName;
    }
}
