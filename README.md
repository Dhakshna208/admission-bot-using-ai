# AI-Powered College Admission Chatbot (MERN + Groq LLaMA)

Simple college-level academic project using MERN stack.

## Modules
- **Backend** (`backend/`): Express REST APIs, MongoDB models, JWT auth, chatbot orchestration.
- **Frontend** (`frontend/`): React pages for student and admin flows.

## Features Implemented
- JWT authentication for admin/student.
- Admin course management (add/edit/delete via REST APIs).
- Admin application review and status update (approve/reject).
- Student chatbot page with hybrid flow:
  - factual course queries from MongoDB
  - conversational queries from Groq LLaMA
  - step-by-step admission flow in chat
- Student admission status page.
- Document upload support via multer local storage.

## Backend APIs
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/courses`
- `POST /api/courses` (admin)
- `PUT /api/courses/:id` (admin)
- `DELETE /api/courses/:id` (admin)
- `POST /api/chat/message` (student)
- `GET /api/chat/history` (student)
- `POST /api/admissions` (student + documents)
- `GET /api/admissions/my` (student)
- `GET /api/admissions` (admin)
- `PATCH /api/admissions/:id/status` (admin)

## Run
### Backend
1. Copy `backend/.env.example` to `backend/.env`
2. Install and run:
   ```bash
   cd backend
   npm install
   npm run dev
   ```

### Frontend
```bash
cd frontend
npm install
npm start
```

## Groq System Prompt
Configured in `backend/services/groqService.js` as a strict college admission counsellor prompt.
