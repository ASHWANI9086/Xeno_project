from pydantic import BaseModel


class EventCreate(BaseModel):
    communication_id: int
    event_type: str


class EventResponse(BaseModel):
    id: int
    communication_id: int
    event_type: str

    class Config:
        from_attributes = True