from fastapi import FastAPI
from pydantic import BaseModel
from model import ResumeMatcher

app = FastAPI(title="AI Matching Service")

matcher = ResumeMatcher()

class MatchRequest(BaseModel):
    resume_text: str
    job_description: str

@app.get("/health")
def health():
    return {"status": "AI matching service running"}

@app.post("/match")
def match_resume(data: MatchRequest):
    score = matcher.match(data.resume_text, data.job_description)

    return {
        "match_score": score,
        "message": "Resume matched successfully"
    }
