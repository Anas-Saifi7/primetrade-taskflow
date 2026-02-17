# TaskFlow Pro – Frontend Developer Assignment

TaskFlow Pro is a full-stack secure dashboard application built with React, Node.js, Express, and MongoDB.

## Features

* JWT-based authentication (Register/Login/Logout)
* Protected dashboard routes
* User profile fetching from backend
* Full CRUD operations on tasks
* Responsive modern UI with TailwindCSS
* Secure password hashing using bcrypt
* REST API backend with validation

## Tech Stack

Frontend: React.js, TailwindCSS, Axios
Backend: Node.js, Express.js
Database: MongoDB

## Setup Instructions

### Backend

cd backend
npm install
npm run dev

### Frontend

cd frontend
npm install
npm run dev

## Scalability Note

The application follows a modular MVC backend structure and component-based frontend architecture. For production scaling, the backend can be containerized and deployed behind a load balancer, while the frontend can be served via CDN platforms such as Vercel. MongoDB Atlas clustering can be used for database scaling.

## Author

Anas – Full Stack Developer
