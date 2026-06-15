from pathlib import Path

from dotenv import load_dotenv
from pydantic_settings import BaseSettings

# Force load .env from the crm-service root so local development always uses the current file.
env_path = Path(__file__).resolve().parents[2] / ".env"
load_dotenv(dotenv_path=env_path, override=True)

class Settings(BaseSettings):

    APP_NAME: str
    APP_ENV: str

    SECRET_KEY: str
    ALGORITHM: str

    ACCESS_TOKEN_EXPIRE_MINUTES: int

    DATABASE_URL: str

    GROQ_API_KEY: str

    class Config:
        env_file = env_path
        env_file_encoding = "utf-8"

settings = Settings()