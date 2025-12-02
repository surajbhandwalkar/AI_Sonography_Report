"""
Reports API Routes
Handles report generation and retrieval endpoints
"""
from fastapi import APIRouter, HTTPException
from typing import List, Dict
from ...services.report_generator import ReportGenerator

# Create router for report endpoints
router = APIRouter()

# Initialize report generator service
report_generator = ReportGenerator()


@router.post("/generate")
async def create_report(report_data: Dict):
    """
    Generate a new sonography report
    
    Args:
        report_data: Dictionary containing report information
        
    Returns:
        The generated report
    """
    try:
        report = await report_generator.generate_report(report_data)
        return {
            "message": "Report generated successfully",
            "report": report
        }
    except Exception as e:
        raise HTTPException(
            status_code=500, 
            detail=f"Error generating report: {str(e)}"
        )


@router.get("/")
async def get_all_reports():
    """
    Retrieve all generated reports
    
    Returns:
        List of all reports
    """
    try:
        reports = await report_generator.get_reports()
        return {
            "count": len(reports),
            "reports": reports
        }
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Error retrieving reports: {str(e)}"
        )


@router.get("/{report_id}")
async def get_report(report_id: str):
    """
    Retrieve a specific report by ID
    
    Args:
        report_id: The unique identifier of the report
        
    Returns:
        The requested report
    """
    try:
        report = await report_generator.get_report_by_id(report_id)
        if not report:
            raise HTTPException(
                status_code=404,
                detail="Report not found"
            )
        return report
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Error retrieving report: {str(e)}"
        )