# HealthGuard Rwanda Frontend

## Student
- Names: (add your names)
- Student ID: (add your student ID)

## Project
HealthGuard Rwanda frontend (React + Vite). This app manages household categories, sectors, citizens, enrollment officers, enrollments, and coverage verifications by calling the HealthGuard Rwanda Spring Boot backend.

## Backend Repository
- https://github.com/<your-username>/health-guard-rwanda-backend

## Prerequisites
- Node.js and npm
- PostgreSQL running
- HealthGuard Rwanda Spring Boot backend running

## Run Backend
1. Open the backend repository.
2. Make sure PostgreSQL is running and your backend database settings are correct.
3. Start Spring Boot (port used by frontend: `http://localhost:8085`).

## Run Frontend
```bash
npm install
npm run dev
```
Open the URL shown by Vite (usually `http://localhost:5173`).

## Notes
- Frontend API base URL is configured in `src/api/api.js`.
- CORS must allow `http://localhost:5173` in the backend.

## Frontend URL
- Vite dev server: `http://localhost:5173`
