from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.models.communication import Communication
from app.models.event import Event
from app.schemas.communication import (
    CommunicationCreate,
    CommunicationResponse,
    CommunicationReceipt
)

router = APIRouter(
    prefix="/communications",
    tags=["Communications"]
)


@router.post("/", response_model=CommunicationResponse)
def create_communication(
    communication: CommunicationCreate,
    db: Session = Depends(get_db)
):

    new_communication = Communication(
        campaign_id=communication.campaign_id,
        customer_id=communication.customer_id
    )

    db.add(new_communication)
    db.commit()
    db.refresh(new_communication)

    return new_communication


@router.post("/receipt", response_model=CommunicationResponse)
def receive_receipt(
    receipt: CommunicationReceipt,
    db: Session = Depends(get_db)
):
    communication = db.query(Communication).filter(
        Communication.id == receipt.communication_id
    ).first()

    if not communication:
        raise HTTPException(status_code=404, detail="Communication not found")

    communication.status = receipt.event_type
    db.add(Event(
        communication_id=communication.id,
        event_type=receipt.event_type
    ))
    db.commit()
    db.refresh(communication)

    return communication


@router.get("/", response_model=list[CommunicationResponse])
def get_communications(
    db: Session = Depends(get_db)
):
    return db.query(Communication).all()