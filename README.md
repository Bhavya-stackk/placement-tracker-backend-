# Placement Tracker

A full-stack MERN (MongoDB, Express, React, Node.js) web app to track internship/placement applications, prep tasks, and DSA practice — built as a resume project for placement season.

## Features

- **Authentication** — Register, Login, Logout (JWT-based)
- **Dashboard** — Welcome message, total companies applied, DSA solved, pending tasks, upcoming interviews
- **Company Tracker** — Add / Edit / Delete / Search companies, with status (Applied, OA, Cleared, Interview Scheduled, Selected, Rejected)
- **Task Manager** — Add / Edit / Delete tasks with deadlines and completion status
- **DSA Progress** — Track Easy/Medium/Hard solved counts with a chart
- **Profile** — Name, college, branch, graduation year, skills
- **Responsive design** — Works on mobile and desktop

## Tech Stack

| Layer      | Technology                                      |
|------------|--------------------------------------------------|
| Frontend   | React (Vite), React Router, Tailwind CSS, Recharts, Axios, Lucide icons |
| Backend    | Node.js, Express.js                               |
| Database   | MongoDB (Mongoose)                                |
| Auth       | JWT + bcrypt password hashing                     |

## Folder Structure

```
placement-tracker/
├── backend/
│   ├── config/db.js              # MongoDB connection
│   ├── models/                   # User, Company, Task schemas
│   ├── controllers/              # Route logic
│   ├── routes/                   # API endpoints
│   ├── middleware/                # Auth check + error handling
│   ├── utils/                     # Token generation, async wrapper
│   ├── server.js                  # Entry point
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── api/axiosInstance.js   # Axios setup with auto JWT header
    │   ├── context/AuthContext.jsx # Global auth state
    │   ├── components/             # Reusable UI pieces
    │   ├── pages/                  # Login, Register, Dashboard, etc.
    │   └── App.jsx                 # Routes
    └── .env.example
```

---

## Setup Instructions

### 1. Install prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher) — check with `node -v`
- A free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) account

### 2. Set up MongoDB Atlas (takes ~5 minutes)
1. Sign up / log in at mongodb.com/cloud/atlas
2. Create a free **M0 cluster**
3. Under **Database Access**, create a database user (username + password) — save these
4. Under **Network Access**, click **Add IP Address** → **Allow Access from Anywhere** (`0.0.0.0/0`) — fine for a student project
5. Click **Connect** → **Drivers** → copy the connection string. It looks like:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
6. Replace `<password>` with your actual password, and add `placementTracker` as the database name right after `.net/`:
   ```
   mongodb+srv://myuser:mypassword@cluster0.xxxxx.mongodb.net/placementTracker?retryWrites=true&w=majority
   ```

### 3. Backend setup
```bash
cd backend
npm install
cp .env.example .env
```
Open `.env` and paste in:
- `MONGO_URI` — the connection string from step 2
- `JWT_SECRET` — any random long string (e.g. mash your keyboard)

Then start the server:
```bash
npm run dev
```
You should see:
```
MongoDB connected: cluster0-xxxxx.mongodb.net
Server running on http://localhost:5000
```

### 4. Frontend setup
Open a **new terminal tab** (keep the backend running):
```bash
cd frontend
npm install
npm run dev
```
Open the URL it prints — usually `http://localhost:5173`.

### 5. Try it out
- Register a new account
- Add a company, a task, some DSA counts, and your profile details
- Check the Dashboard to see everything reflected

---

## Common Errors & How to Avoid Them

| Error | Cause | Fix |
|---|---|---|
| `MongoDB connection failed` | Wrong `MONGO_URI`, or IP not whitelisted in Atlas | Double-check `.env`, confirm Network Access allows your IP (or `0.0.0.0/0`) |
| `Network Error` in the browser console | Backend isn't running, or wrong port | Make sure `npm run dev` is running in `backend/` on port 5000 |
| CORS error in browser console | Frontend URL doesn't match `CLIENT_URL` in backend `.env` | Confirm frontend runs on `http://localhost:5173` and backend `.env` has `CLIENT_URL=http://localhost:5173` |
| `Not authorized, no token provided` | You're logged out or token expired | Log in again |
| `Email already registered` | You tried registering with an email already in the database | Log in instead, or use a different email |
| Blank white page | JS error — check browser console (F12) | Read the error message; it usually names the exact file/line |
| `EADDRINUSE: address already in use :::5000` | Another process is already using port 5000 | Stop the other process, or change `PORT` in backend `.env` |

**General tip:** always run `npm install` inside **both** `backend/` and `frontend/` folders separately — they have separate `package.json` files and separate dependencies.

---

## How Auth Works (for your interview explanation)

1. On **Register/Login**, the backend hashes the password with bcrypt, checks credentials, and returns a **JWT token**.
2. The frontend stores this token in `localStorage` and attaches it to every API request as `Authorization: Bearer <token>` (see `src/api/axiosInstance.js`).
3. Protected backend routes use `middleware/authMiddleware.js` to verify the token before allowing access.
4. **Logout** simply deletes the token from `localStorage` — since JWTs are stateless, there's nothing to invalidate server-side.

## Talking Points for Recruiters

- Full CRUD (Create, Read, Update, Delete) implemented for two resources (Companies, Tasks)
- JWT authentication with protected routes on both frontend (`PrivateRoute`) and backend (`authMiddleware`)
- RESTful API design with proper HTTP status codes and centralized error handling
- MongoDB schema design with relationships (`user` field referencing the `User` who owns each Company/Task)
- Debounced search implementation for the company search bar
- Responsive, component-based React architecture with a global auth context
- Data visualization with Recharts for DSA progress

## Possible Extensions (if you want to add more later)
- Filter companies by status
- Email/password reset flow
- Deploy backend (Render/Railway) + frontend (Vercel/Netlify) and add the live link to your resume
- Add pagination for companies/tasks
- Dark mode toggle
