# Serenity AI - Mental Health Platform

## Overview
Serenity AI is an AI-powered web system designed for mental health services. It integrates Face Recognition for secure authentication and Emotion Detection to provide personalized AI recommendations.

## Features
- **Secure Face Login**: Biometric authentication using facial recognition.
- **Emotion Detection**: Real-time mood analysis from facial expressions.
- **AI Dashboard**: Personalized recommendations based on your emotional state.
- **Premium UI**: Modern, glassmorphism-inspired design with smooth animations.

## Prerequisites
- Node.js (v16+)
- Python (v3.8+)

## How to Run

### 1. Backend Setup
The backend handles face recognition and API requests.
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```
*Server will start at http://localhost:8000*

### 2. Frontend Setup
The frontend is the user interface.
```bash
cd frontend
npm install
npm run dev
```
*App will run at http://localhost:5173*

## Tech Stack
- **Frontend**: React, Vite, Tailwind CSS, Framer Motion
- **Backend**: FastAPI, OpenCV, NumPy
