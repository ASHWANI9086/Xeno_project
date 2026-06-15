from pydantic import BaseModel


class ChannelSendRequest(BaseModel):
    communication_id: int
    campaign_id: int
    customer_id: int
    channel: str
    message: str
    recipient: str


class ChannelReceiptPayload(BaseModel):
    communication_id: int
    event_type: str
