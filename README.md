# AI-Powered College Admission Chatbot using MERN + Groq LLaMA

A simple, college-level academic project built with:
- **Frontend:** React.js
- **Backend:** Node.js + Express.js
- **Database:** MongoDB (local or Atlas)
- **AI:** LLaMA model via Groq API

This project supports 2 roles:
- **Student**: register/login, ask chatbot, apply for admission, track status.
- **Admin**: login, manage courses, view applications, approve/reject admissions.

---

## 1) Project Folder Structure

```text
admission-bot-using-ai/
  backend/
    config/
    controllers/
    middleware/
    models/
    routes/
    services/
    uploads/
    server.js
  frontend/
    public/
    src/
  README.md
```

---

## 2) Features Implemented

- JWT authentication (student/admin)
- Role-based APIs
- Course CRUD (admin)
- Student admission applications + status tracking
- Local document upload (multer)
- Hybrid chatbot logic:
  - factual queries from MongoDB course data
  - conversational queries from Groq LLaMA
  - rule-based admission flow in chat

---

## 3) Prerequisites (Install on a New Device)

Install these first:

1. **Git**
2. **Node.js 18+ and npm**
3. **MongoDB**
   - Option A: Local MongoDB server
   - Option B: MongoDB Atlas URI
4. **Groq API Key** (from Groq Console)

Check installation:

```bash
node -v
npm -v
git --version
```

---

## 4) Clone and Open Project

```bash
git clone <your-repo-url>
cd admission-bot-using-ai
```

---

## 5) Backend Setup (From Scratch)

### Step 1: Create backend env file

Copy the template:

```bash
cp backend/.env.example backend/.env
```

Now edit `backend/.env` and set real values:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/admission_bot
JWT_SECRET=your_strong_secret
GROQ_API_KEY=your_real_groq_api_key
ADMIN_EMAIL=admin@college.edu
ADMIN_PASSWORD=Admin@123
```

> If using MongoDB Atlas, replace `MONGO_URI` with Atlas connection string.

### Step 2: Install backend dependencies

```bash
cd backend
npm install
```

### Step 3: Start backend

Use either:

```bash
npm start
```

or (for auto-reload, if nodemon is available):

```bash
npm run dev
```

Backend should run at:
- `http://localhost:5000`
- Health check: `http://localhost:5000/api/health`

---

## 6) Frontend Setup (From Scratch)

Open a **new terminal** from project root:

```bash
cd frontend
npm install
npm start
```

Frontend should run at:
- `http://localhost:3000`

---

## 7) Run on Another Device in Same Wi-Fi/LAN

If backend + frontend are running on one laptop (host machine) and you want to open app on mobile/another laptop:

### A) Find host machine local IP

- Windows: `ipconfig`
- macOS/Linux: `ifconfig` or `ip a`

Example IP: `192.168.1.10`

### B) Make frontend call host backend

Edit file: `frontend/src/services/api.js`

Change:

```js
const API_BASE = "http://localhost:5000/api";
```

to:

```js
const API_BASE = "http://192.168.1.10:5000/api";
```

(Use your actual host IP)

### C) Allow frontend to bind all interfaces

Run frontend with:

- macOS/Linux:
  ```bash
  HOST=0.0.0.0 npm start
  ```
- Windows (PowerShell):
  ```powershell
  $env:HOST="0.0.0.0"; npm start
  ```

### D) Open in other device browser

```text
http://192.168.1.10:3000
```

Also ensure firewall allows ports **3000** and **5000**.

---

## 8) Default Admin Login

Admin user is auto-created from `.env` values when backend starts first time:

- Email: value of `ADMIN_EMAIL`
- Password: value of `ADMIN_PASSWORD`

Default template values:
- `admin@college.edu`
- `Admin@123`

---

## 9) Main API Endpoints

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`

### Courses
- `GET /api/courses`
- `POST /api/courses` (admin)
- `PUT /api/courses/:id` (admin)
- `DELETE /api/courses/:id` (admin)

### Chatbot
- `POST /api/chat/message` (student)
- `GET /api/chat/history` (student)

### Admissions
- `POST /api/admissions` (student + documents)
- `GET /api/admissions/my` (student)
- `GET /api/admissions` (admin)
- `PATCH /api/admissions/:id/status` (admin)

---

## 10) Troubleshooting

1. **MongoDB connection failed**
   - Check if MongoDB service is running
   - Verify `MONGO_URI`

2. **Groq API error**
   - Check valid `GROQ_API_KEY`
   - Ensure internet is available

3. **Frontend cannot call backend**
   - Verify `API_BASE` in `frontend/src/services/api.js`
   - Check backend is running on port 5000

4. **Cannot open from another device**
   - Use host local IP, not localhost
   - Run frontend with `HOST=0.0.0.0`
   - Open firewall ports 3000 and 5000

---

## 11) Groq System Prompt Location

The chatbot system prompt is defined in:
- `backend/services/groqService.js`

You can update prompt text there for your viva/demo needs.
