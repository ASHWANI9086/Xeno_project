from pydantic import BaseModel


class OrderCreate(BaseModel):
    customer_id: int
    amount: float


class OrderResponse(BaseModel):
    id: int
    customer_id: int
    amount: float

    class Config:
        from_attributes = True