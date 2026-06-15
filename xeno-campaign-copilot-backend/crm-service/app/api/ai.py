from fastapi import APIRouter
from app.schemas.ai import MessageRequest
from app.services.ai_service import generate_campaign_message

router = APIRouter(
    prefix="/ai",
    tags=["AI Copilot"]
)

@router.post("/generate-message")
def generate_message(
    request: MessageRequest
):
    result = generate_campaign_message(
        request.segment_rule
    )

    return {
        "message": result
    }