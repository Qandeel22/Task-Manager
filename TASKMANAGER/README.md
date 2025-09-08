# Task Manager (MERN)

A full‑stack task management app with role‑based access control (Admin, Member). Admins can create/manage tasks and users; members view and update their assigned tasks. Includes dashboards, charts, and Excel exports.

## Tech Stack
- Backend: Node.js, Express, MongoDB (Mongoose), JWT, Multer, ExcelJS
- Frontend: React (Vite), React Router, Axios, TailwindCSS, Recharts, React Hot Toast

## Monorepo Layout
- `backend/`: Express API server
- `frontend/Task-manager/`: React SPA

## Prerequisites
- Node.js 18+
- MongoDB running locally or a MongoDB URI

## Environment Variables
Create `backend/.env` with:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/taskmanager
JWT_SECRET=change_me_in_production
CLIENT_URL=http://localhost:5173
ADMIN_INVITE_TOKEN=optional_admin_invite_token
```
Create `frontend/Task-manager/.env` (optional if using defaults):
```
VITE_API_BASE=http://localhost:5000
```

## Install & Run
### Backend
```
cd backend
npm install
npm run dev
```
- Server: `http://localhost:5000`
- Static uploads served at: `/uploads/*`

### Frontend
```
cd frontend/Task-manager
npm install
npm run dev
```
- App: `http://localhost:5173`

## API Overview
- Auth: `/api/auth/register`, `/api/auth/login`, `/api/auth/profile` (GET/PUT)
- Users (admin): `/api/users/`, `/api/users/:id`
- Tasks:
  - GET `/api/tasks/` (admin: all; member: assigned)
  - GET `/api/tasks/:id`
  - POST `/api/tasks` (admin)
  - PUT `/api/tasks/:id`
  - DELETE `/api/tasks/:id` (admin)
  - PUT `/api/tasks/:id/status`
  - PUT `/api/tasks/:id/todo`
- Reports (admin): `/api/reports/export/tasks`, `/api/reports/export/users`

## Auth Flow
- Register/Login returns a JWT.
- Frontend stores token in `localStorage` as `token`.
- Requests include `Authorization: Bearer <token>` via Axios interceptor.

## Roles
- `admin`: Full access to manage tasks and users; view admin dashboard.
- `member`: Access limited to assigned tasks; view user dashboard.

## File Uploads
- POST `/api/auth/upload-image` with `multipart/form-data`, field name `image`.
- Files saved to `backend/uploads/`, served at `http://localhost:5000/uploads/<filename>`.

## Build & Production
- Backend: `npm start` (uses `node server.js`)
- Frontend: `npm run build` then `npm run preview` (or serve `dist/` with your server)

## Notes on Fixes Applied
- Fixed password update salting (`genSalt`), corrected task status assignments, aligned uploads static route to `/uploads`, removed unused import, and set frontend `BASE_URL` to `http://localhost:5000` to match backend.
- No logic changes beyond bug fixes; behavior preserved.

## Troubleshooting
- If MongoDB connection fails, verify `MONGO_URI` and that MongoDB is running.
- CORS: ensure `CLIENT_URL` matches your frontend origin.
- Token issues: clear browser `localStorage` and re-login.
