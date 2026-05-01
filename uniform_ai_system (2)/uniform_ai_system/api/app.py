from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from api.decision_support_api import router as decision_router
from api.data_api import router as data_router
import sqlite3

app = FastAPI(title="Uniform AI System", version="1.0.0")

# Initialize database tables on startup
@app.on_event("startup")
def initialize_database():
    """Create necessary database tables if they don't exist"""
    try:
        conn = sqlite3.connect("uniform_ai.db")
        cursor = conn.cursor()
        
        # Create schools table
        cursor.execute("""
        CREATE TABLE IF NOT EXISTS schools (
            school_id TEXT PRIMARY KEY,
            school_name TEXT NOT NULL,
            academic_year TEXT NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
        """)
        
        conn.commit()
        conn.close()
        print("[OK] Database tables initialized successfully")
    except Exception as e:
        print(f"[ERROR] Database initialization failed: {e}")

# Allow frontend to call backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(decision_router)
app.include_router(data_router)

@app.get("/")
def home():
    return {"status": "Backend running", "version": "1.0.0"}
