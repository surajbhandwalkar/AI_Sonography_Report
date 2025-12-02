"""
Sonography API Routes
Handles image upload and processing endpoints
"""
from fastapi import APIRouter, UploadFile, File, HTTPException
from ...services.ai_agent import AIAgent

# Create router for sonography endpoints
router = APIRouter()

# AI agent service (will be initialized lazily)
_ai_agent = None

def get_ai_agent():
    """Get or create AI agent instance"""
    global _ai_agent
    if _ai_agent is None:
        _ai_agent = AIAgent()
    return _ai_agent


@router.post("/upload")
async def upload_sonography_image(file: UploadFile = File(...)):
    """
    Upload and process a sonography image
    
    Args:
        file: The image file to upload
        
    Returns:
        Processing result from AI agent
    """
    # Validate file type
    if not file.content_type or not file.content_type.startswith('image/'):
        raise HTTPException(
            status_code=400, 
            detail="Invalid file type. Please upload an image file."
        )
    
    # Get AI agent instance
    ai_agent = get_ai_agent()
    
    # Process the image using AI agent
    result = await ai_agent.process_image(file)
    
    return {
        "message": "Image uploaded and processed successfully",
        "result": result
    }


@router.get("/analyses")
async def get_all_analyses():
    """
    Get all image analyses
    
    Returns:
        List of all processed image analyses
    """
    ai_agent = get_ai_agent()
    analyses = ai_agent.get_all_analyses()
    return {
        "count": len(analyses),
        "analyses": analyses
    }


@router.get("/status")
async def get_ai_status():
    """
    Get AI service status
    
    Returns:
        Status of AI configuration
    """
    ai_agent = get_ai_agent()
    return ai_agent.get_status()
