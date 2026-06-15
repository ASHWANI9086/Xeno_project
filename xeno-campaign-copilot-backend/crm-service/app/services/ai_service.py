from fastapi import HTTPException
from groq import AuthenticationError, Groq
from app.core.config import settings
print("CONFIG KEY =", repr(settings.GROQ_API_KEY))

client = Groq(
    api_key=settings.GROQ_API_KEY
)

def generate_campaign_message(segment_rule: str):

    print("Segment:", segment_rule)

    try:
        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {
                    "role": "user",
                    "content": f"Create a marketing message for customers where {segment_rule}"
                }
            ]
        )
    except AuthenticationError:
        raise HTTPException(
            status_code=401,
            detail="Invalid Groq API key. Verify GROQ_API_KEY in .env and your Groq dashboard."
        )

    print("Groq Response Received")

    return response.choices[0].message.content


def generate_personalized_message(
    segment_rule: str,
    template_message: str,
    customer: dict
):
    print("Personalizing message for:", customer.get("name"))

    prompt = (
        "Create a personalized WhatsApp message for the customer below. "
        "Use the base offer text exactly as a guide, and make it feel friendly, personal, "
        "and specific to the customer details. Include the customer's first name and ensure "
        "this reads like a WhatsApp message.\n\n"
        f"Customer name: {customer.get('name', 'Shopper')}\n"
        f"Customer city: {customer.get('city', 'Unknown')}\n"
        f"Customer email: {customer.get('email', 'N/A')}\n"
        f"Customer phone: {customer.get('phone', 'N/A')}\n"
        f"Segment rule: {segment_rule}\n"
        f"Base offer: {template_message}\n"
    )

    try:
        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {
                    "role": "user",
                    "content": prompt
                }
            ]
        )
    except AuthenticationError:
        raise HTTPException(
            status_code=401,
            detail="Invalid Groq API key. Verify GROQ_API_KEY in .env and your Groq dashboard."
        )

    print("Groq personalization response received")

    return response.choices[0].message.content