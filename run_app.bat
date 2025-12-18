@echo off
echo Starting Serenity AI...

start cmd /k "cd backend && uvicorn main:app --reload"
timeout /t 5
start cmd /k "cd frontend && npm run dev"

echo App is running! Check the new windows.
