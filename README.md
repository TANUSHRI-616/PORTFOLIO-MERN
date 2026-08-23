Personal Resume — MERN Stack

A dynamic personal resume web application built using the **MERN Stack**. This project transforms a traditional static HTML/CSS/JavaScript resume into a full-stack application where resume information is stored in **MongoDB** and dynamically displayed through a **React + Vite** frontend.

Features

* 👤 Personal details and profile
* 💻 Projects section
* 🏆 Certifications section
* 💼 Internships section
* 🧭 Sidebar navigation using React Router
* 🔄 Dynamic data fetching from MongoDB
* 📱 Clean and responsive user interface
* 🔌 REST API integration
* ➕ Ability to add and update resume data
Tech Stack

**Frontend**

* React.js
* Vite
* React Router
* Axios
* HTML5
* CSS3
* JavaScript

**Backend**

* Node.js
* Express.js
* Mongoose
* CORS

**Database**

* MongoDB Atlas

**Tools**

* Visual Studio Code
* Postman
* Git & GitHub

## 🏗️ Project Structure

```text
resume-MERN/
│
├── BACKEND/
│   ├── models/
│   │   └── Resume.js
│   ├── ROUTES/
│   │   └── resumeRoutes.js
│   └── server.js
│
└── frontend/
    └── src/
        ├── assets/
        ├── components/
        │   └── Sidebar.jsx
        ├── pages/
        │   ├── Personal.jsx
        │   ├── Projects.jsx
        │   ├── Certifications.jsx
        │   └── Internships.jsx
        ├── App.jsx
        ├── App.css
        └── main.jsx
```

## 🔄 How It Works

The resume information is stored in MongoDB as a structured document containing personal details, skills, projects, certifications and internships.

The **Express + Node.js backend** provides REST APIs to access this information. The React frontend uses **Axios** to send requests to these APIs and dynamically displays the returned data.

```text
MongoDB
   ↓
Mongoose
   ↓
Express REST API
   ↓
Axios
   ↓
React + Vite
   ↓
Resume Pages
```

React Router allows users to navigate between different sections using the sidebar without reloading the entire application.

## 🔗 API Operations

```text
GET  /api/resume
GET  /api/resume/projects
GET  /api/resume/certifications
GET  /api/resume/internships
POST /api/resume
PUT  /api/resume/add-project/:id
```

## ⚙️ Run Locally

### Backend

```bash
cd BACKEND
npm install
node server.js
```

Backend runs on:

```text
http://localhost:5000
```

### Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on the Vite development server, usually:

```text
http://localhost:5173
```

## 🎯 Objective

The objective of this project is to demonstrate the practical implementation of the **MERN stack**, including React component-based development, REST APIs, database integration, routing and dynamic data rendering.

## 🔮 Future Enhancements

* Complete CRUD operations
* Admin authentication
* Edit resume data directly from the frontend
* Resume PDF download
* Contact form
* Dark/light mode
* Responsive mobile navigation

## 👩‍💻 Author

**S Tanushri**
BE CSE — Meenakshi Sundararajan Engineering College
