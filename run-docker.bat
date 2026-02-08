@echo off
IF NOT EXIST backend\.env (
  copy backend\.env.example backend\.env >nul
  echo Created backend/.env from .env.example
  echo Please edit backend/.env and set GROQ_API_KEY, then run this file again.
  pause
  exit /b 0
)

docker compose up --build -d

echo.
echo Application started:
echo Frontend: http://localhost
echo Backend Health: http://localhost:5000/api/health
pause
