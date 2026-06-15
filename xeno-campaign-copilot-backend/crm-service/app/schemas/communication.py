from pydantic import BaseModel


class CommunicationCreate(BaseModel):
    campaign_id: int
    customer_id: int


class CommunicationResponse(BaseModel):
    id: int
    campaign_id: int
    customer_id: int
    status: str

    class Config:
        from_attributes = True


class CommunicationReceipt(BaseModel):
    communication_id: int
    event_type: str
