# LearnerOfString

**LearnerOfString** is a modern Learning Management System (LMS) designed to facilitate seamless interaction between students and teachers. It features a robust backend for data management and a polished frontend for an engaging user experience.

## 🚀 Features

### Frontend (Student & Teacher Portal)

-   **Role-Based Dashboards**: tailored experiences for Students and Teachers.
-   **Course Management**: Teachers can easily `Create Class`, manage course details, and view enrolled students.
-   **Course Discovery**: Students can browse available courses and access learning materials.
-   **Responsive Design**: Fully responsive UI built with Tailwind CSS and Radix UI components.
-   **Secure Authentication**: Integrated with Firebase for secure user management.

### Backend (API Service)

-   **RESTful Architecture**: Built on Express.js for scalable API route handling.
-   **Database Integration**: MongoDB integration for storing users, courses, and enrollment data.
-   **Real-time Updates**: Optimized for quick data retrieval and updates.

## 🛠️ Technology Stack

### Frontend

-   **Framework**: [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
-   **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) + [Radix UI](https://www.radix-ui.com/)
-   **Animation**: [Motion](https://motion.dev/) (Framer Motion)
-   **Routing**: React Router DOM v7
-   **Authentication**: Firebase

### Backend

-   **Runtime**: Node.js
-   **Framework**: [Express.js](https://expressjs.com/)
-   **Database**: [MongoDB](https://www.mongodb.com/)
-   **Utilities**: CORS, Dotenv, Nodemon

## 📂 Project Structure

```
learnerOfString/
├── learn-of-string-backend/    # Express API Server
│   ├── index.js                # Server entry point
│   ├── package.json            # Backend dependencies
│   └── ...
├── learn-of-string-forntend/   # React Client Application
│   ├── src/                    # Source code
│   ├── public/                 # Static assets
│   ├── vite.config.js          # Vite configuration
│   └── ...
└── README.md                   # Project Documentation
```

## ⚡ Getting Started

### Prerequisites

-   **Node.js**: Ensure you have Node.js installed.
-   **pnpm**: This project uses `pnpm` for package management.
-   **MongoDB**: You need a running MongoDB instance or connection string.

### 1. Backend Setup

Navigate to the backend directory and install dependencies:

```bash
cd learn-of-string-backend
pnpm install
```

Start the backend server:

```bash
pnpm dev
```

The server will run on `http://localhost:3000`.

### 2. Frontend Setup

Navigate to the frontend directory and install dependencies:

```bash
cd ../learn-of-string-forntend
pnpm install
```

Start the frontend development server:

```bash
pnpm dev
```

## 🔗 API Overview

The backend exposes several key endpoints:

| Method | Endpoint        | Description                                        |
| :----- | :-------------- | :------------------------------------------------- |
| `POST` | `/users/create` | Register a new user (Student/Teacher).             |
| `GET`  | `/users/:email` | Fetch user details by email.                       |
| `GET`  | `/courses`      | specific courses based on query (`email`, `role`). |
| `POST` | `/courses`      | Create a new course (Teacher only).                |
| `GET`  | `/courses/:id`  | Get details of a specific course.                  |
| `GET`  | `/students`     | List all registered students.                      |

## 📄 License

This project is licensed under the ISC License.
