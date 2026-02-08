#!/usr/bin/env bash
set -e

if [ ! -f backend/.env ]; then
  cp backend/.env.example backend/.env
  echo "Created backend/.env from .env.example. Please edit GROQ_API_KEY before running again."
  exit 0
fi

docker compose up --build -d

echo "\nApplication started:"
echo "Frontend: http://localhost"
echo "Backend Health: http://localhost:5000/api/health"
