# Job Portal Platform

A full-stack Job Portal Platform developed using the MERN Stack (MongoDB, Express.js, React.js, and Node.js). The platform connects job seekers with employers and provides an easy way to find jobs, apply for positions, and manage job postings.

## Features

### Authentication & User Roles
- User Registration and Login
- Separate login options for Job Seekers and Employers
- Role-based access for different users

### For Job Seekers
- Browse available jobs by category
- Explore jobs based on availability
- View job details
- Apply for job opportunities
- Prevent duplicate applications for the same job
- Receive and view notifications

### For Employers
- Post new job opportunities
- View the number of applicants for each job
- View applicants' CVs
- Manage job postings

### Other Features
- Home Page
- About Page
- Contact Page with an Interactive Map
- User-friendly interface

## Technologies Used

**Frontend:**
- React.js
- HTML
- CSS
- JavaScript

**Backend:**
- Node.js
- Express.js

**Database:**
- MongoDB

**Tools:**
- Git & GitHub
- VS Code
- Postman

## Project Structure

```text
job-portal-platform/
│
├── frontend/
│
├── backend/
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Navigate to the Project Folder

```bash
cd job-portal-platform
```

### 3. Install Backend Dependencies

```bash
cd backend
npm install
```

### 4. Start the Backend Server

```bash
npm run dev
```

### 5. Install Frontend Dependencies

Open a new terminal:

```bash
cd frontend
npm install
```

### 6. Start the Frontend

```bash
npm run dev
```

## Environment Variables

Create a `.env` file inside the backend folder and add your required environment variables.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

## Project Status

Developed as a full-stack MERN Stack project. Further improvements and features may be added.

