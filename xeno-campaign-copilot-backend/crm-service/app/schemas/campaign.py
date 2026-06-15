from pydantic import BaseModel


class CampaignCreate(BaseModel):
    name: str
    segment_rule: str
    channel: str = "WhatsApp"
    message: str = "Send this exclusive discount to your high-value shoppers via WhatsApp."


class CampaignResponse(BaseModel):
    id: int
    name: str
    segment_rule: str
    status: str

    class Config:
        from_attributes = True