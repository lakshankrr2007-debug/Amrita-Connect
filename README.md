# Amrita Connect – Academic Management Portal

## 1. Project Overview

**Amrita Connect** is a browser-based academic management portal designed to simplify the interaction between students and faculty members. The application provides separate interfaces for students and faculty, allowing academic information to be recorded, managed, and accessed through a centralized interface.

Faculty members can maintain subject-wise academic records, including attendance, daily test marks, projects, assignments, and examination scores. Students can log in to view their individual academic performance and monitor their progress across different subjects.

The current implementation is a front-end prototype that uses browser `localStorage` to store application data without requiring a backend server or database.

## 2. Problem Statement

Managing academic information across multiple subjects and assessment components can become difficult when records are maintained separately. Students may also find it challenging to track their attendance, assessment marks, and overall academic progress.

Amrita Connect aims to provide a simple, unified interface where faculty members can maintain academic records and students can conveniently access their own information.

## 3. Project Objectives

- Develop separate login interfaces for students and faculty.
- Provide subject-wise academic record management.
- Enable faculty members to enter and update student performance data.
- Allow students to view their individual academic records.
- Organize attendance and assessment information in a structured format.
- Build a responsive browser-based application using web technologies.
- Demonstrate client-side data storage using JavaScript and `localStorage`.

## 4. Key Features

- **Role-based interfaces:** Separate student and faculty views.
- **Student login:** Students can access their individual academic information.
- **Faculty login:** Faculty members can manage academic records.
- **Attendance management:** Record and view subject-wise attendance.
- **Daily test management:** Maintain daily assessment marks.
- **Project evaluation:** Record mid-term and end-term project marks.
- **Assignment management:** Maintain assignment scores.
- **Examination marks:** Record external examination marks.
- **Local data persistence:** Store application data in browser `localStorage`.
- **Subject-wise organization:** Keep academic information organized by subject.

## 5. Student Module

The student module provides an interface for students to access their academic information.

Students can:

- Log in through the student login interface.
- View their subject-wise attendance records.
- Check daily test scores.
- View mid-term and end-term project marks.
- Access assignment scores.
- View external examination marks.
- Monitor their academic performance across subjects.

Each student is intended to access only their own academic information through the student interface.

## 6. Faculty Module

The faculty module provides functionality for managing student academic records.

Faculty members can:

- Log in through the faculty login interface.
- Select the relevant subject.
- Record and update student attendance.
- Enter daily test marks.
- Maintain mid-term and end-term project scores.
- Record assignment marks.
- Enter external examination marks.
- Manage academic information through the faculty interface.

## 7. Academic Record Management

The application organizes academic information into the following categories:

| Academic Component | Purpose |
|---|---|
| Attendance | Track student attendance for each subject |
| Daily Tests | Maintain regular assessment scores |
| Mid-term Project | Record mid-term project evaluation |
| End-term Project | Record end-term project evaluation |
| Assignments | Maintain assignment marks |
| External Examination | Record external examination marks |

This structure provides students and faculty with a consistent way to access academic information.

## 8. Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Defines the application structure |
| Tailwind CSS | Provides utility-based styling |
| Custom CSS | Handles additional styling |
| Vanilla JavaScript | Implements application functionality |
| Lucide Icons | Provides interface icons |
| Browser localStorage | Stores application data locally |

## 9. Project Architecture

Amrita Connect follows a simple front-end architecture in which HTML defines the page structure, CSS handles presentation, and JavaScript manages application logic and data storage.

The application is divided into three main components:

- **Presentation Layer:** Displays the student and faculty interfaces.
- **Application Logic Layer:** Handles login, navigation, rendering, and academic record operations.
- **Local Storage Layer:** Stores and retrieves application data using browser `localStorage`.

No backend API or remote database is currently implemented.

## 10. Project Structure

```text
Amrita-Connect/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   ├── data.js
│   └── app.js
│
└── README.md
```

### File Description

- `index.html` – Contains the main page structure and application interface.
- `css/style.css` – Contains custom styles and visual presentation.
- `js/data.js` – Defines the student list and subject information.
- `js/app.js` – Implements login handling, interface rendering, and local storage operations.
- `README.md` – Contains project documentation and setup instructions.

## 11. Application Workflow

1. The user opens the application in a web browser.
2. The user selects the appropriate login interface.
3. The application validates the demo login details.
4. Based on the selected role, the corresponding dashboard is displayed.
5. Faculty members can manage academic records.
6. Students can access their individual academic information.
7. Changes are stored in the browser's local storage.
8. Stored information can be retrieved when the application is opened again in the same browser.

## 12. Data Storage and Management

The current version uses the browser's `localStorage` API for client-side data persistence.

This approach allows the application to:

- Store academic records without a server.
- Retrieve previously stored information.
- Retain data across browser sessions on the same browser and origin.
- Demonstrate basic data management using JavaScript.

**Important:** `localStorage` is browser-specific and does not synchronize records between different users or devices. It is suitable for prototyping, not for managing real institutional academic records.

## 13. Installation and Setup

### Prerequisites

- A modern web browser.
- Python installed (optional, if using a local HTTP server).
- Git (optional, for cloning the repository).

### Clone the Repository

```bash
git clone <repository-url>
```

### Navigate to the Project Directory

```bash
cd Amrita-Connect
```

### Run the Application

**Option 1: Open directly**

Open `index.html` in a supported web browser.

**Option 2: Use Python HTTP Server**

```bash
python -m http.server 8000
```

Open the following address in your browser:

```text
http://localhost:8000
```

## 14. Limitations

The current implementation is a front-end prototype and has the following limitations:

- Login credentials are intended for demonstration purposes.
- No backend server or database is connected.
- Data is stored locally in the browser.
- Records are not synchronized across devices or users.
- `localStorage` does not provide secure authentication or access control.
- The application is not suitable for storing actual student records.

## 15. Future Enhancements

The application can be extended with the following features:

- Backend development using Python, Node.js, or another server-side framework.
- Database integration using PostgreSQL or MySQL.
- Secure authentication and role-based authorization.
- Centralized academic record management.
- Real-time synchronization between student and faculty accounts.
- Attendance percentage and academic performance calculations.
- Student performance analytics and visual dashboards.
- Report generation and downloadable academic records.
- Deployment on a cloud platform.

## 16. Conclusion

Amrita Connect demonstrates how a browser-based academic management portal can organize student and faculty interactions through separate interfaces. By bringing attendance, tests, projects, assignments, and examination marks into one application, the project provides a foundation for centralized academic record management. The current front-end implementation uses HTML, Tailwind CSS, JavaScript, and browser local storage, with scope for future development into a full-stack academic management system.

## 17. License

This project is intended for educational and demonstration purposes. Add a license file if you plan to distribute the project under a specific open-source license.
