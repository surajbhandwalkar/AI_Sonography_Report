"""
Data Models and Schemas
Pydantic models for request/response validation
"""
from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class PatientInfo(BaseModel):
    """Patient information model"""
    id: str
    name: str
    age: int
    gender: str
    medical_history: Optional[str] = None


class ImageUploadResponse(BaseModel):
    """Response model for image upload"""
    analysis_id: str
    filename: str
    status: str
    findings: str


class ReportRequest(BaseModel):
    """Request model for report generation"""
    patient_id: str
    content: str
    findings: Optional[str] = None


class ReportResponse(BaseModel):
    """Response model for generated reports"""
    id: str
    patient_id: str
    content: str
    findings: str
    created_at: str
    status: str