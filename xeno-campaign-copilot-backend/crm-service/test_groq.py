from groq import AuthenticationError, Groq
from app.core.config import settings

client = Groq(
    api_key=settings.GROQ_API_KEY
)

try:
    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {
                "role": "user",
                "content": "Hello"
            }
        ]
    )
    print(response.choices[0].message.content)
except AuthenticationError as exc:
    print("Authentication failed:", exc)
    print("Check GROQ_API_KEY in .env and verify the key on the Groq dashboard.")