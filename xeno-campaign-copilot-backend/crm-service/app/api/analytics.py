from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db.database import get_db

from app.models.customer import Customer
from app.models.order import Order
from app.models.campaign import Campaign
from app.models.communication import Communication
from app.models.event import Event

router = APIRouter(
    prefix="/analytics",
    tags=["Analytics"]
)


@router.get("/dashboard")
def dashboard(
    db: Session = Depends(get_db)
):

    total_customers = db.query(Customer).count()
    total_orders = db.query(Order).count()
    total_campaigns = db.query(Campaign).count()
    total_communications = db.query(Communication).count()

    opened = (
        db.query(Event)
        .filter(Event.event_type == "OPENED")
        .count()
    )

    clicked = (
        db.query(Event)
        .filter(Event.event_type == "CLICKED")
        .count()
    )

    delivered = (
        db.query(Event)
        .filter(Event.event_type == "DELIVERED")
        .count()
    )

    failed = (
        db.query(Event)
        .filter(Event.event_type == "FAILED")
        .count()
    )

    read = (
        db.query(Event)
        .filter(Event.event_type == "READ")
        .count()
    )

    return {
        "total_customers": total_customers,
        "total_orders": total_orders,
        "total_campaigns": total_campaigns,
        "total_communications": total_communications,
        "opened": opened,
        "clicked": clicked,
        "delivered": delivered,
        "failed": failed,
        "read": read
    }