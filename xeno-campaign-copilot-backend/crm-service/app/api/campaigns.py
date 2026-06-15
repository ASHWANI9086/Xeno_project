import json
import random
from urllib import request as urllib_request

from fastapi import APIRouter, Depends, BackgroundTasks
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.models.campaign import Campaign
from app.models.communication import Communication
from app.models.customer import Customer
from app.models.event import Event
from app.services.ai_service import generate_personalized_message
from app.services.segmentation_service import get_segment_customers

from app.schemas.campaign import (
    CampaignCreate,
    CampaignResponse
)
from app.schemas.channel import ChannelSendRequest

CHANNEL_SERVICE_URL = "http://127.0.0.1:8000/channel/send"


def _send_to_channel_service(payload: dict):
    body = json.dumps(payload).encode("utf-8")
    req = urllib_request.Request(
        CHANNEL_SERVICE_URL,
        data=body,
        headers={"Content-Type": "application/json"},
        method="POST"
    )
    try:
        urllib_request.urlopen(req, timeout=10)
    except Exception:
        # This stub mimics a channel service failing to accept a request.
        pass

router = APIRouter(
    prefix="/campaigns",
    tags=["Campaigns"]
)


@router.post("/", response_model=CampaignResponse)
def create_campaign(
    campaign: CampaignCreate,
    background_tasks: BackgroundTasks,
    db: Session = Depends(get_db)
):

    new_campaign = Campaign(
        name=campaign.name,
        segment_rule=campaign.segment_rule,
        status="sent"
    )

    db.add(new_campaign)
    db.commit()
    db.refresh(new_campaign)

    # Audience Generation
    customers = get_segment_customers(db, campaign.segment_rule)

    for customer in customers:
        communication = Communication(
            campaign_id=new_campaign.id,
            customer_id=customer.id,
            status=f"QUEUED via {campaign.channel}"
        )

        db.add(communication)
        db.flush()

        if campaign.channel == "WhatsApp" and not customer.phone:
            communication.status = "SKIPPED_NO_PHONE"
            continue

        recipient = customer.phone or customer.email or "unknown"
        personalized_message = campaign.message

        if campaign.channel == "WhatsApp":
            try:
                personalized_message = generate_personalized_message(
                    campaign.segment_rule,
                    campaign.message,
                    {
                        "name": customer.name,
                        "email": customer.email,
                        "phone": customer.phone,
                        "city": customer.city,
                    }
                )
            except Exception:
                personalized_message = campaign.message

        background_tasks.add_task(
            _send_to_channel_service,
            ChannelSendRequest(
                communication_id=communication.id,
                campaign_id=new_campaign.id,
                customer_id=customer.id,
                channel=campaign.channel,
                message=personalized_message,
                recipient=recipient,
            ).dict()
        )

    db.commit()

    return new_campaign


@router.get("/", response_model=list[CampaignResponse])
def get_campaigns(
    db: Session = Depends(get_db)
):
    return db.query(Campaign).all()