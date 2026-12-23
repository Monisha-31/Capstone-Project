# Medicine Reminder (MERN)
Users log in, add medicines with date and time, see Due Now / Upcoming / Missed labels and mark them Taken. Learning project only, not a medical product.

## Live link
Live link : https://capstone-project-1-unm7.onrender.com

## Features
Register, login, logout; add, view, edit, delete; mark as taken; today's dashboard in time order; protected pages; labels refresh every minute.
Rule: Due Now from the set time for 30 minutes, then Missed. Editing a medicine resets it to Pending.

## Technologies
MongoDB Atlas, Mongoose, Express, React (Vite), React Router, Node.js, bcryptjs, JWT.

## Setup (Node.js 20 or newer)
1. In MongoDB Atlas create a free cluster, a database user, and allow your IP under Network Access. Copy the connection string.
2. Server: `cd server`, `npm install`, copy `.env.example` to `.env`, fill it, `npm run dev`
3. Client (second terminal): `cd client`, `npm install`, copy `.env.example` to `.env`, `npm run dev`
4. Open http://localhost:5173

## Environment variables
Server: PORT, MONGO_URI, JWT_SECRET, CLIENT_URL. Client: VITE_API_URL

## API endpoints
| Method | URL | Body / note |
|---|---|---|
| POST | /api/auth/register | name, email, password |
| POST | /api/auth/login | email, password |
| GET, POST | /api/medicines | token needed; POST: name, dosage, date, time, notes |
| GET, PUT, DELETE | /api/medicines/:id | token needed |

## Test login
Register this on your running app: test@example.com / Test@123 (sample data only).

## Deployment
1. Push to GitHub.
2. Atlas Network Access: allow 0.0.0.0/0 so the host can connect.
3. Render Web Service: root `server`, build `npm install`, start `npm start`, add MONGO_URI, JWT_SECRET, CLIENT_URL.
4. Netlify: base `client`, build `npm run build`, publish `client/dist`, set VITE_API_URL to https://YOUR-API.onrender.com/api
5. Set CLIENT_URL on Render to the Netlify URL (no trailing slash) and redeploy.

## AI prompts used
| Prompt | What I checked or changed |
|---|---|
| "Give complete project file and steps to run" (with the requirement document) | (fill in) |
| (your debugging prompt) | (fill in) |
| (your documentation or testing prompt) | (fill in) |
