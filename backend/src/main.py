"""
Sonography Dashboard - FastAPI Backend
Main application entry point
"""
import os
from pathlib import Path
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .api.routes import sonography, reports
from dotenv import load_dotenv

# Load environment variables from .env file
# Get the backend directory path
backend_dir = Path(__file__).parent.parent
env_path = backend_dir / '.env'
load_dotenv(dotenv_path=env_path)

# Verify environment loaded
if os.getenv("OPENAI_API_KEY"):
    print("✅ Environment variables loaded successfully")
else:
    print(f"⚠️  .env file path: {env_path}")
    print(f"⚠️  .env exists: {env_path.exists()}")

# Create FastAPI application
app = FastAPI(
    title="Sonography Dashboard API",
    description="API for managing sonography images and reports",
    version="1.0.0"
)

# Configure CORS middleware to allow frontend access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify exact origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include API routers
app.include_router(
    sonography.router, 
    prefix="/api/sonography", 
    tags=["Sonography"]
)
app.include_router(
    reports.router, 
    prefix="/api/reports", 
    tags=["Reports"]
)


@app.get("/")
def root():
    """Root endpoint - API health check"""
    return {
        "message": "Sonography Dashboard API",
        "status": "running",
        "version": "1.0.0"
    }


@app.get("/api/health")
def health_check():
    """Health check endpoint"""
    return {"status": "healthy"}