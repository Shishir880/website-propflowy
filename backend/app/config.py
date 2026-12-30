from functools import lru_cache
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Application settings loaded from environment variables or .env."""

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    database_url: str = "sqlite:///./propflowy.db"
    allowed_origins: str = (
        "http://localhost:3000,http://127.0.0.1:3000,"
        "https://propflowy.com,https://www.propflowy.com"
    )
    admin_api_key: str = ""

    telegram_bot_token: str = ""
    telegram_chat_id: str = ""
    notify_partial_leads: bool = False

    resend_api_key: str = ""
    notify_email: str = ""
    from_email: str = "PropFlowy Alerts <onboarding@resend.dev>"

    gemini_api_key: str = ""
    gemini_model: str = "gemini-2.5-flash"

    @property
    def sqlalchemy_database_url(self) -> str:
        """Normalize Postgres URLs for SQLAlchemy + psycopg v3."""
        url = (self.database_url or "").strip()
        if not url:
            return "sqlite:///./propflowy.db"
        if url.startswith("postgres://"):
            return url.replace("postgres://", "postgresql+psycopg://", 1)
        if url.startswith("postgresql://") and "+psycopg" not in url:
            return url.replace("postgresql://", "postgresql+psycopg://", 1)
        return url

    @property
    def cors_origins_list(self) -> list[str]:
        return [
            origin.strip()
            for origin in self.allowed_origins.split(",")
            if origin.strip()
        ]


@lru_cache
def get_settings() -> Settings:
    return Settings()
