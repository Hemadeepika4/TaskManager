# Task Manager Application

## Project Overview

The Task Manager Application is a full-stack web application developed to help users efficiently organize and manage daily tasks. The system allows users to create, update, delete, and monitor tasks with features such as due dates, reminders, priorities, and task status tracking.

The application also includes secure authentication, ensuring that users can safely manage their personal tasks through a protected dashboard.

---

## Features

### User Authentication
- User Signup and Login
- Secure Password Encryption using bcryptjs
- JWT-based Authentication
- Protected User Dashboard

### Task Management
Users can:

- Create Tasks
- Edit Existing Tasks
- Delete Tasks
- Add Task Title and Description
- Set Due Dates
- Add Reminders
- Set Task Priority (Low, Medium, High)
- Update Task Status (Pending, In Progress, Completed)

### Search and Filtering
- Search Tasks
- Filter Tasks Based on Priority
- Filter Tasks Based on Status

### Additional Functionalities
- Personalized Task Management
- User-specific Task Storage
- Responsive User Interface

---

# Technologies Used

## Frontend
- React.js
- Vite
- React Router DOM
- Axios
- CSS

## Backend
- Node.js
- Express.js

## Database
- MongoDB
- Mongoose

## Authentication & Security
- JSON Web Token (JWT)
- bcryptjs

## Development Tools
- VS Code
- Nodemon
- Git

---

# Prerequisites / Pre-Installations

Before running the project, ensure the following software and tools are installed.

## 1. Node.js and npm

Install Node.js (includes npm package manager).

Verify installation:

```bash
node -v
npm -v
```

Recommended Version:
- Node.js v18 or above

---

## 2. MongoDB

Install MongoDB locally or use MongoDB Atlas cloud database.

Verify installation:

```bash
mongod --version
```

---

## 3. Visual Studio Code (VS Code)

Recommended IDE for development.

Recommended Extensions:
- ES7+ React/Redux Snippets
- MongoDB for VS Code
- Prettier
- ESLint

---

## 4. Git

Install Git for version control.

Verify installation:

```bash
git --version
```

---

## 5. Web Browser

Any modern browser can be used:

- Google Chrome
- Microsoft Edge
- Mozilla Firefox

---

## Required npm Packages

The required packages will be installed automatically using:

```bash
npm install
```

### Backend Dependencies

```bash
npm install express mongoose dotenv cors bcryptjs jsonwebtoken nodemon
```

### Frontend Dependencies

```bash
npm install axios react-router-dom
```

---

# Project Structure

```bash
Task_Manager/
│
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── config/
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── styles/
│   │   └── App.jsx
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

# Installation and Setup

## Step 1: Clone Repository

```bash
git clone <repository-url>
cd Task_Manager
```

---

## Step 2: Backend Setup

Move to backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside backend folder:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

Start backend server:

```bash
npm run dev
```

Backend server runs at:

```bash
http://localhost:5000
```

---

## Step 3: Frontend Setup

Move to frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Run frontend application:

```bash
npm run dev
```

Frontend runs at:

```bash
http://localhost:5173
```

---

# Database Schema

## User Model

| Field | Type |
|--------|------|
| name | String |
| email | String |
| password | String |

---

## Task Model

| Field | Type |
|--------|------|
| user | ObjectId |
| title | String |
| description | String |
| dueDate | Date |
| reminder | Date |
| priority | String |
| status | String |

---

# API Endpoints

## Authentication APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/signup | Register a new user |
| POST | /api/auth/login | Login user |

---

## Task APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/tasks | Fetch all tasks |
| POST | /api/tasks | Create a task |
| PUT | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

---

# Workflow of the Application

1. User signs up or logs into the application.

2. JWT authentication token is generated for secure access.

3. User enters the dashboard.

4. Tasks can be created, edited, updated, or deleted.

5. Users can add:
   - Due Date
   - Reminder
   - Priority
   - Status

6. Tasks are stored securely in MongoDB.

7. Users can search and filter tasks for better task management.

---

# Functional Modules

### Authentication Module
Responsible for:
- Signup
- Login
- Secure authentication
- Session handling

### Task Management Module
Responsible for:
- Creating tasks
- Updating tasks
- Deleting tasks
- Tracking task status

### Search & Filter Module
Responsible for:
- Searching tasks
- Filtering tasks by priority
- Filtering tasks by status

### Database Module
Responsible for:
- User data storage
- Task information storage

---

# Future Enhancements

- Email Reminder Notifications
- Calendar Integration
- Task Categories
- Dark Mode
- Real-time Notifications
- Drag-and-Drop Task Scheduling

---

# System Requirements

Minimum Requirements:

- RAM: 4 GB
- Storage: 2 GB Free Space
- Operating System: Windows / Linux / macOS
- Stable Internet Connection

---

# Conclusion

The Task Manager Application provides an efficient and user-friendly solution for organizing daily activities and improving productivity. Through secure authentication, task prioritization, reminders, and task status management, the system enables users to effectively manage their tasks in an organized manner.


AUTHOR : Hema Deepika

Contact : velagahema@gmail.com
