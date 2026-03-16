@echo off
echo Starting RAG Evaluation System...

echo Starting FastAPI Backend...
start cmd /k "uvicorn app.main:app --reload"

echo Starting React Frontend...
start cmd /k "cd frontend && npm run dev"

echo Both servers are starting in separate windows.
echo - Backend API will be available at http://localhost:8000
echo - Frontend Preview will be available at http://localhost:5173
pause
