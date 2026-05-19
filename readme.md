# MERN To-Do App

A full-stack To-Do application built using the MERN Stack:

- MongoDB
- Express.js
- React.js
- Node.js

This project allows users to add, delete, and mark tasks as completed. The tasks are stored permanently using MongoDB Atlas.

---

# Features

- Add new tasks
- Delete tasks
- Mark tasks as completed
- Store tasks in MongoDB
- REST API integration
- Responsive and clean UI

---

# Tech Stack

## Frontend
- React.js
- Axios
- CSS

## Backend
- Node.js
- Express.js

## Database
- MongoDB Atlas
- Mongoose

---

# Project Structure

```txt
mern-todo-app/
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── .env
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── .gitignore
└── README.md
```

---

# Installation and Setup

## Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/mern-todo-app.git
```

---

# Backend Setup

## Navigate to backend folder

```bash
cd backend
```

## Install dependencies

```bash
npm install
```

## Create `.env` file

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

## Run backend server

```bash
nodemon server.js
```

Server runs on:

```txt
http://localhost:5000
```

---

# Frontend Setup

## Navigate to frontend folder

```bash
cd frontend
```

## Install dependencies

```bash
npm install
```

## Start React app

```bash
npm start
```

Frontend runs on:

```txt
http://localhost:3000
```

---

# API Endpoints

## Get All Todos

```http
GET /api/todos
```

## Add Todo

```http
POST /api/todos
```

## Delete Todo

```http
DELETE /api/todos/:id
```

## Toggle Complete

```http
PUT /api/todos/:id
```

---

# Screenshots

Add screenshots here after deployment.

Example:

```markdown
![Home Page](screenshot.png)
```

---

# Future Improvements

- User Authentication
- Edit Tasks
- Due Dates
- Dark Mode
- Drag and Drop
- Tailwind CSS UI
- Deployment

---

# Deployment

## Frontend
Deploy using:
- Vercel

## Backend
Deploy using:
- Render

## Database
- MongoDB Atlas

---

# Author

ABINESH S

---

# License

This project is licensed under the MIT License.
