from fastapi import FastAPI, File, UploadFile, HTTPException, Depends, Form
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
import cv2
import numpy as np
from deepface import DeepFace
import pickle
from database import init_db, get_db, User
import os

app = FastAPI(title="Serenity AI API", description="Backend for Serenity AI Mental Health Platform")

# CORS Setup
origins = [
    "http://localhost:5173",
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize Database
init_db()

@app.get("/")
async def root():
    return {"message": "Welcome to Serenity AI API"}

@app.post("/auth/register")
async def register_user(name: str = Form(...), file: UploadFile = File(...), db: Session = Depends(get_db)):
    try:
        contents = await file.read()
        nparr = np.frombuffer(contents, np.uint8)
        img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
        
        if img is None:
            raise HTTPException(status_code=400, detail="Invalid image format")

        # Get embedding using DeepFace
        # enforce_detection=False to avoid error if face not found immediately, but we want to ensure face exists
        try:
            embedding_objs = DeepFace.represent(img_path=img, model_name="VGG-Face", enforce_detection=True)
        except ValueError:
             raise HTTPException(status_code=400, detail="No face detected in the image")
        
        if not embedding_objs:
            raise HTTPException(status_code=400, detail="No face detected in the image")

        # Use the first face found
        embedding = embedding_objs[0]["embedding"]
        
        # Serialize encoding
        encoding_bytes = pickle.dumps(embedding)

        new_user = User(name=name, face_encoding=encoding_bytes)
        db.add(new_user)
        db.commit()
        db.refresh(new_user)

        return {"status": "success", "message": f"User {name} registered successfully"}

    except Exception as e:
        print(f"Register Error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/auth/login")
async def login_with_face(file: UploadFile = File(...), db: Session = Depends(get_db)):
    try:
        # Read image file
        contents = await file.read()
        nparr = np.frombuffer(contents, np.uint8)
        img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
        
        if img is None:
            raise HTTPException(status_code=400, detail="Invalid image format")

        try:
            embedding_objs = DeepFace.represent(img_path=img, model_name="VGG-Face", enforce_detection=True)
        except ValueError:
             return {"status": "failed", "message": "No face detected. Please try again."}

        if not embedding_objs:
            return {"status": "failed", "message": "No face detected. Please try again."}
        
        unknown_embedding = embedding_objs[0]["embedding"]

        # Get all users
        users = db.query(User).all()
        
        found_user = None
        threshold = 0.4 # Cosine similarity threshold for VGG-Face (usually around 0.4)
        
        for user in users:
            known_embedding = pickle.loads(user.face_encoding)
            
            # Calculate Cosine Similarity
            # Cosine Distance = 1 - Cosine Similarity
            # But DeepFace usually returns embeddings. We can calculate distance manually or use DeepFace.verify if we had images.
            # Let's calculate Euclidean distance or Cosine distance manually.
            
            a = np.array(known_embedding)
            b = np.array(unknown_embedding)
            
            # Cosine Distance
            cosine_distance = 1 - (np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b)))
            
            if cosine_distance < threshold:
                found_user = user
                break
        
        if found_user:
            # Mock Emotion Detection (Random for prototype)
            import random
            emotions = ["Happy", "Calm", "Stressed", "Neutral"]
            detected_emotion = random.choice(emotions)
            
            return {
                "status": "success",
                "message": "Face verified successfully",
                "user": found_user.name,
                "emotion": detected_emotion,
            }
        else:
            return {"status": "failed", "message": "Face not recognized. Please register first."}

    except Exception as e:
        print(f"Login Error: {e}")
        raise HTTPException(status_code=500, detail=str(e))
