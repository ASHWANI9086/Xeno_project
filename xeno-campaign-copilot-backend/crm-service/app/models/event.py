from sqlalchemy import Column, Integer, String, ForeignKey

from app.db.database import Base


class Event(Base):
    __tablename__ = "events"

    id = Column(Integer, primary_key=True, index=True)

    communication_id = Column(
        Integer,
        ForeignKey("communications.id")
    )

    event_type = Column(String)