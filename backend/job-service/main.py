import psycopg2, os, time
from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="Job Service")

def get_db_connection():
    for _ in range(10):
        try:
            return psycopg2.connect(
                host=os.getenv("DB_HOST"),
                database="recruitment",
                user="admin",
                password="admin"
            )
        except psycopg2.OperationalError:
            print("Waiting for PostgreSQL...")
            time.sleep(2)
    raise Exception("Database not available")

class Job(BaseModel):
    title: str
    description: str
    skills: list[str]
    experience: int

@app.get("/health")
def health():
    return {"status": "Job service running"}

@app.post("/jobs")
def create_job(job: Job):
    conn = get_db_connection()
    cur = conn.cursor()

    cur.execute(
        "INSERT INTO jobs (title, description, skills, experience) VALUES (%s,%s,%s,%s)",
        (job.title, job.description, ",".join(job.skills), job.experience)
    )
    conn.commit()
    conn.close()

    return {"message": "Job created"}
