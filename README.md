## Dockerized Full-Stack Application (Learning Project)

This is a simple full-stack application built to explore, learn, and understand how Docker works in a real-world setup.

The project demonstrates how a frontend, backend, and database can be containerized and run together using Docker and Docker Compose, while communicating over a shared network.

## Tech Stack

- Frontend: React (TypeScript, Vite)

- Backend: Node.js (native http module)

- Database: MySQL

- Containerization: Docker, Docker Compose

## Project Structure
```
├── frontend/          # React (Vite + TypeScript)
├── backend/           # Node.js HTTP server
├── docker-compose.yml
├── .env               # Root environment variables
```

## How to Run the Project
### Clone the repository
```bash
git clone https://github.com/hBilal-Zia/learning-docker.git
cd learning-docker
```
### Populate environment variables

This project uses three .env files.

- Frontend Environment (frontend/.env)
    - `VITE_API_URL`

- Backend Environment (backend/.env)
    - `PORT`
    - `DB_USER`
    - `DB_PASSWORD`
    - `DB_HOST`
    - `DB_PORT`
    - `DB_NAME`
- Root Environment (.env in project root)
    - `PORT`
    - `DB_USER`
    - `DB_PASSWORD`
    - `DB_NAME`
    - `VITE_API_URL`


Docker Compose automatically loads this file and uses it for variable substitution and build arguments.

## Build and start the application
```bash
docker-compose up --build
```

This will:

- Start the MySQL database

- Start the Node.js backend

- Build and serve the React frontend

## Access the application

- Frontend: http://localhost:5173

- Backend API: http://localhost:3000/users

## What This Project Demonstrates

- Docker Compose service orchestration

- Container-to-container communication

- Difference between localhost and Docker service names

- Build-time vs runtime environment variables in Vite

- Multi-stage Docker builds for frontend applications

- Running a full-stack application entirely with Docker
