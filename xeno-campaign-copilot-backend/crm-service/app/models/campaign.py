from sqlalchemy import Column, Integer, String, DateTime
from sqlalchemy.sql import func

from app.db.database import Base


class Campaign(Base):
    __tablename__ = "campaigns"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(String, nullable=False)

    segment_rule = Column(String)

    status = Column(String, default="draft")

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )