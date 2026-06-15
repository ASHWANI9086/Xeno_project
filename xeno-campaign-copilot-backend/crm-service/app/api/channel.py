import json
import random
import time
from typing import Any
from urllib import request as urllib_request

from fastapi import APIRouter, BackgroundTasks

from app.schemas.channel import ChannelReceiptPayload, ChannelSendRequest

router = APIRouter(
    prefix="/channel",
    tags=["Channel Service"]
)

CALLBACK_URL = "http://127.0.0.1:8000/communications/receipt"


def _post_to_crm(path: str, payload: dict[str, Any]) -> None:
    body = json.dumps(payload).encode("utf-8")
    req = urllib_request.Request(
        path,
        data=body,
        headers={"Content-Type": "application/json"},
        method="POST"
    )
    try:
        urllib_request.urlopen(req, timeout=10)
    except Exception:
        # In a real service, we would retry and log the failure.
        pass


def _simulate_callback_flow(payload: ChannelSendRequest) -> None:
    # Simulate channel delivery latency and the lifecycle of engagement events.
    time.sleep(1.0)
    delivered = random.random() < 0.92

    if delivered:
        _post_to_crm(CALLBACK_URL, {
            "communication_id": payload.communication_id,
            "event_type": "DELIVERED"
        })

        time.sleep(0.35)
        opened = random.random() < 0.68
        if opened:
            _post_to_crm(CALLBACK_URL, {
                "communication_id": payload.communication_id,
                "event_type": "OPENED"
            })

            time.sleep(0.25)
            read = random.random() < 0.55
            if read:
                _post_to_crm(CALLBACK_URL, {
                    "communication_id": payload.communication_id,
                    "event_type": "READ"
                })

            clicked = random.random() < 0.32
            if clicked:
                _post_to_crm(CALLBACK_URL, {
                    "communication_id": payload.communication_id,
                    "event_type": "CLICKED"
                })
    else:
        _post_to_crm(CALLBACK_URL, {
            "communication_id": payload.communication_id,
            "event_type": "FAILED"
        })


@router.post("/send")
def send_message(
    request: ChannelSendRequest,
    background_tasks: BackgroundTasks
):
    background_tasks.add_task(_simulate_callback_flow, request)
    return {
        "status": "queued",
        "communication_id": request.communication_id,
        "channel": request.channel,
        "recipient": request.recipient
    }
