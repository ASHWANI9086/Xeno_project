from sqlalchemy import Column, Integer, String, ForeignKey

from app.db.database import Base


class Communication(Base):
    __tablename__ = "communications"

    id = Column(Integer, primary_key=True, index=True)

    campaign_id = Column(
        Integer,
        ForeignKey("campaigns.id")
    )

    customer_id = Column(
        Integer,
        ForeignKey("customers.id")
    )

    status = Column(String, default="pending")