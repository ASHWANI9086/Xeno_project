from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.db import base
from app.db.database import Base, engine

from app.api.auth import router as auth_router
from app.api.customers import router as customer_router
from app.api.orders import router as order_router
from app.api.campaigns import router as campaign_router
from app.api.communication import router as communication_router
from app.api.channel import router as channel_router
from app.api.event import router as event_router
from app.api.analytics import router as analytics_router
from app.api.ai import router as ai_router

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Xeno Campaign Copilot",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(customer_router)
app.include_router(order_router)
app.include_router(campaign_router)
app.include_router(channel_router)
app.include_router(communication_router)
app.include_router(event_router)
app.include_router(analytics_router)
app.include_router(ai_router)

@app.get("/")
def health():
    return {
        "status": "running",
        "service": "crm-service"
    }