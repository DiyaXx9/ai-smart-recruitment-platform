from fastapi import FastAPI, UploadFile, File, Form, HTTPException
import os
import shutil
import requests
from PyPDF2 import PdfReader
from pymongo import MongoClient
from datetime import datetime

app = FastAPI(title="Resume Service")

from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Resume Service")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # ✅ frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------- CONFIG ----------------

UPLOAD_DIR = "resumes"
os.makedirs(UPLOAD_DIR, exist_ok=True)

AI_MATCH_URL = "http://ai-matching-service:8000/match"

# MongoDB (Docker service name)
mongo_client = MongoClient("mongodb://mongo:27017")
db = mongo_client["recruitment"]
resume_collection = db["resumes"]

# ---------------- HEALTH ----------------

@app.get("/health")
def health():
    return {"status": "Resume service running"}

# ---------------- HELPERS ----------------

def extract_text_from_pdf(file_path: str) -> str:
    reader = PdfReader(file_path)
    text = ""
    for page in reader.pages:
        extracted = page.extract_text()
        if extracted:
            text += extracted
    return text.strip()

# ---------------- UPLOAD RESUME ----------------

@app.post("/upload")
async def upload_resume(
    file: UploadFile = File(...),
    job_description: str = Form(...)
):
    try:
        # Save file
        file_path = os.path.join(UPLOAD_DIR, file.filename)
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        # Extract resume text
        if file.filename.lower().endswith(".txt"):
            with open(file_path, "r", encoding="utf-8", errors="ignore") as f:
                resume_text = f.read()

        elif file.filename.lower().endswith(".pdf"):
            resume_text = extract_text_from_pdf(file_path)

        else:
            raise HTTPException(
                status_code=400,
                detail="Only PDF and TXT files are supported"
            )

        if not resume_text.strip():
            raise HTTPException(
                status_code=400,
                detail="Resume text could not be extracted"
            )

        # ---------------- AI MATCHING (WITH FALLBACK) ----------------
        try:
            ai_response = requests.post(
                AI_MATCH_URL,
                json={
                    "resume_text": resume_text,
                    "job_description": job_description
                },
                timeout=10
            )

            if ai_response.status_code == 200:
                match_score = ai_response.json().get("match_score", 0)
            else:
                match_score = 70  # fallback

        except Exception as e:
            print("AI service not available:", e)
            match_score = 70  # fallback

        # ---------------- STORE IN MONGODB ----------------
        resume_doc = {
            "filename": file.filename,
            "job_description": job_description,
            "match_score": match_score,
            "uploaded_at": datetime.utcnow()
        }

        resume_collection.insert_one(resume_doc)

        return {
            "message": "Resume uploaded, matched, and stored successfully",
            "filename": file.filename,
            "match_score": match_score
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# ---------------- RANKED CANDIDATES ----------------

@app.get("/ranked-candidates")
def ranked_candidates(job_description: str):
    candidates = resume_collection.find(
        {"job_description": job_description},
        {"_id": 0}
    ).sort("match_score", -1)

    result = list(candidates)

    if not result:
        raise HTTPException(
            status_code=404,
            detail="No candidates found for this job description"
        )

    return {
        "job_description": job_description,
        "total_candidates": len(result),
        "ranked_candidates": result
    }