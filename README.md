# AI-Powered College Admission Chatbot using MERN + Groq LLaMA

A simple, college-level academic project built with:
- **Frontend:** React.js
- **Backend:** Node.js + Express.js
- **Database:** MongoDB
- **AI:** LLaMA model via Groq API

---

## Fastest Way (One Click on Friend's Laptop) - Docker

If your friend has **Docker Desktop** installed, they can run everything in one go.

### 1) Install Docker Desktop
- Windows/Mac: Install Docker Desktop and start it.
- Linux: Install Docker Engine + Docker Compose plugin.

### 2) Get project code
```bash
git clone <your-repo-url>
cd admission-bot-using-ai
```

### 3) First time only: create env file
```bash
cp backend/.env.example backend/.env
```
Now open `backend/.env` and set:
- `GROQ_API_KEY` (required)
- `JWT_SECRET` (recommended strong value)

> `MONGO_URI` in `.env` can stay as-is for normal local run, but Docker compose automatically uses internal mongo service.

### 4) One-click run
- **Windows:** double-click `run-docker.bat`
- **Mac/Linux:** run `./run-docker.sh`

(Equivalent command)
```bash
docker compose up --build -d
```

### 5) Open app
- Frontend: `http://localhost`
- Backend health: `http://localhost:5000/api/health`

### 6) Stop app
```bash
docker compose down
```

### 7) Reset complete data (optional)
```bash
docker compose down -v
```

---

## Docker Services Included

`docker-compose.yml` runs 3 containers:
1. `mongo` (MongoDB database)
2. `backend` (Express API on port 5000)
3. `frontend` (Nginx + React build on port 80)

The frontend proxies:
- `/api/*` -> backend
- `/uploads/*` -> backend uploads

So the app works from a single URL (`http://localhost`).

---

## Manual Run (Without Docker)

### Backend
```bash
cp backend/.env.example backend/.env
cd backend
npm install
npm start
```

### Frontend
```bash
cd frontend
npm install
npm start
```

Frontend: `http://localhost:3000`  
Backend: `http://localhost:5000`

---

## LAN / Other Device Access (Mobile or Friend in Same Wi-Fi)

### Docker mode (recommended)
On host laptop, find local IP (example `192.168.1.10`), then open on other device:
```text
http://192.168.1.10
```

### Manual mode
If not using Docker, update `frontend/src/services/api.js` API base URL to host IP and run frontend with host binding.

---

## Default Admin Login
Admin is auto-created from `backend/.env`:
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`

Template default:
- `admin@college.edu`
- `Admin@123`

---

## Main APIs
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/courses`
- `POST /api/courses` (admin)
- `PUT /api/courses/:id` (admin)
- `DELETE /api/courses/:id` (admin)
- `POST /api/chat/message` (student)
- `GET /api/chat/history` (student)
- `POST /api/admissions` (student)
- `GET /api/admissions/my` (student)
- `GET /api/admissions` (admin)
- `PATCH /api/admissions/:id/status` (admin)

---

## Troubleshooting
1. Docker not starting -> open Docker Desktop first.
2. Groq API errors -> check `GROQ_API_KEY` in `backend/.env`.
3. Port busy -> free ports 80/5000/27017 or change compose mappings.
4. Frontend blank after start -> check `docker compose logs frontend`.

