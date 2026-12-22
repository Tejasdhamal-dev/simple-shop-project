import os

from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text

from app.database import Base, SessionLocal, engine
from app.routers import auth, external, messages, orders, products, reviews, users
from app.seed import seed_products, seed_users

load_dotenv()

# Create database tables if they do not exist yet
Base.metadata.create_all(bind=engine)

# Seed initial products and users on first run
db = SessionLocal()
try:
    seed_products(db)
    seed_users(db)
finally:
    db.close()

app = FastAPI(
    title="Simple Shop API",
    description="Production-ready Backend API for Simple Shop built with FastAPI",
    version="2.0.0",
)

cors_origins = [
    origin.strip()
    for origin in os.getenv(
        "CORS_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173"
    ).split(",")
    if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register feature routers under /api
app.include_router(auth.router, prefix="/api")
app.include_router(users.router, prefix="/api")
app.include_router(products.router, prefix="/api")
app.include_router(orders.router, prefix="/api")
app.include_router(messages.router, prefix="/api")
app.include_router(reviews.router, prefix="/api")
app.include_router(external.router, prefix="/api")


@app.get("/")
def read_root():
    return {"message": "Simple Shop Backend is running!"}


@app.get("/api/health")
def health_check():
    db = SessionLocal()
    try:
        db.execute(text("SELECT 1"))
        return {"status": "ok", "database": "connected"}
    finally:
        db.close()
