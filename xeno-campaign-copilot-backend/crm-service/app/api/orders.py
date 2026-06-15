from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db.database import get_db

from app.models.order import Order
from app.models.customer import Customer

from app.schemas.order import (
    OrderCreate,
    OrderResponse
)

router = APIRouter(
    prefix="/orders",
    tags=["Orders"]
)


@router.post(
    "/",
    response_model=OrderResponse
)
def create_order(
    payload: OrderCreate,
    db: Session = Depends(get_db)
):
    customer = db.query(Customer).filter(
        Customer.id == payload.customer_id
    ).first()

    if not customer:
        return {
            "message": "Customer not found"
        }

    order = Order(
        customer_id=payload.customer_id,
        amount=payload.amount
    )

    db.add(order)

    customer.total_spend += payload.amount

    db.commit()
    db.refresh(order)

    return order


@router.get("/")
def get_orders(
    db: Session = Depends(get_db)
):
    return db.query(Order).all()