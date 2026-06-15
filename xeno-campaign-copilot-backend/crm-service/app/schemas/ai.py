from pydantic import BaseModel

class MessageRequest(BaseModel):
    segment_rule: str