from pydantic import BaseModel
from typing import Optional


class CustomerCreate(BaseModel):
    name: str
    email: str
    phone: Optional[str] = None
    city: Optional[str] = None


class CustomerResponse(BaseModel):
    id: int
    name: str
    email: str
    phone: str | None
    city: str | None
    total_spend: float

    class Config:
        from_attributes = True