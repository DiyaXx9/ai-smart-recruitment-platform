from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import psycopg2, jwt, datetime, os, time

app = FastAPI(title="Auth Service")

from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # ✅ frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


SECRET_KEY = "secret123"

class LoginRequest(BaseModel):
    email: str
    password: str

def get_db_connection():
    for _ in range(10):  # retry 10 times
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

@app.get("/health")
def health():
    return {"status": "Auth service running"}

@app.post("/login")
def login(data: LoginRequest):
    conn = get_db_connection()
    cur = conn.cursor()

    cur.execute(
        "SELECT * FROM users WHERE email=%s AND password=%s",
        (data.email, data.password)
    )
    user = cur.fetchone()

    conn.close()

    if not user:
        raise HTTPException(status_code=401, detail="Invalid credentials")

    token = jwt.encode(
        {
            "email": data.email,
            "exp": datetime.datetime.utcnow() + datetime.timedelta(hours=1)
        },
        SECRET_KEY,
        algorithm="HS256"
    )
    return {"access_token": token}
