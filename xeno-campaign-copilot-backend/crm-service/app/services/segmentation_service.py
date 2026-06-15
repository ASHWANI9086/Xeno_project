import re

from sqlalchemy.orm import Session
from app.models.customer import Customer


def get_segment_customers(
    db: Session,
    rule: str
):
    match = re.match(r"^\s*total_spend\s*>\s*(\d+(?:\.\d+)?)\s*$", rule)
    if match:
        threshold = float(match.group(1))
        return (
            db.query(Customer)
            .filter(Customer.total_spend > threshold)
            .all()
        )

    return []