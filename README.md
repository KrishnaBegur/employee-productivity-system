 # 🚀 Employee Productivity & Work Tracking System

A **full‑stack enterprise-ready application** to track employee attendance, productivity, departments, and work hours — built to showcase **real‑world backend + frontend skills** and strengthen your **GitHub & resume**.

---

## ✨ Why This Project?

This project is designed to demonstrate:

* Clean **Spring Boot backend architecture**
* RESTful API design
* Real-time **attendance tracking**
* Modular **React frontend**
* Database-driven enterprise features

Perfect for:

* 🔹 Freshers & Entry-level Developers
* 🔹 Java / Full‑Stack Job Interviews
* 🔹 GitHub Portfolio Projects

---

## 🛠️ Tech Stack

### Backend

* ☕ Java 17+
* 🌱 Spring Boot
* 🧩 Spring Data JPA (Hibernate)
* 🛢️ MySQL
* 🔐 REST APIs

### Frontend

* ⚛️ React.js
* 🎨 HTML, CSS, JavaScript
* 🔗 Axios
* 📊 Lucide Icons

---

## 📌 Core Features

### 👨‍💼 Employee Management

* Add / Update / View employees
* Assign employees to departments

### 🏢 Department Management

* Technology
* HR
* Finance
* Marketing
* Operations

### ⏱️ Attendance Tracking

* Clock In / Clock Out
* Daily attendance records
* Automatic work hour calculation

### 📊 Dashboard

* Total Employees
* Present / Absent Count
* Attendance Percentage

---

## 🗂️ Project Structure

```
employee-productivity-system
│
├── backend
│   ├── controller
│   ├── service
│   ├── repository
│   ├── entity
│   └── EmployeeProductivitySystemApplication.java
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── services
│   │   └── App.js
│   └── package.json
│
└── README.md
```

---

## ⚙️ Setup Instructions

### 🔹 Backend Setup

1. Clone repository

```bash
git clone https://github.com/your-username/employee-productivity-system.git
```

2. Configure MySQL

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/employee_productivity_db
spring.datasource.username=root
spring.datasource.password=your_password
```

3. Run backend

```bash
mvn clean install
mvn spring-boot:run
```

Backend runs at:
👉 `http://localhost:8080`

---

### 🔹 Frontend Setup

```bash
cd frontend
npm install
npm start
```

Frontend runs at:
👉 `http://localhost:3000`

---

## 🔗 API Highlights

| Method | Endpoint                  | Description       |
| ------ | ------------------------- | ----------------- |
| GET    | /api/employees            | Get all employees |
| POST   | /api/employees            | Add employee      |
| POST   | /api/attendance/clock-in  | Clock In          |
| POST   | /api/attendance/clock-out | Clock Out         |

---

## 📸 Screens (Coming Soon)

* Dashboard
* Attendance Tracker
* Department View

---

## 🎯 Future Enhancements

* ✅ Role-based authentication (JWT)
* 📈 Advanced analytics
* 🧾 Monthly reports
* ☁️ Cloud deployment

---

## 🤝 Contribution

Contributions are welcome!

1. Fork the repo
2. Create feature branch
3. Commit changes
4. Open Pull Request

---

## 👨‍💻 Author

**ShriKrishna Begur**
Backend / Full Stack Developer
📍 India

---

⭐ If you like this project, give it a **star** — it helps a lot!

Happy Coding 🚀
