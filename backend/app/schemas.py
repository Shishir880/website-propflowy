from datetime import datetime
from pydantic import BaseModel, Field


class LeadCreate(BaseModel):
    """Payload sent by /book on step 1 (partial) and step 2 (complete)."""

    name: str = Field(..., min_length=1, max_length=160)
    phone: str = Field(..., min_length=3, max_length=64)
    email: str | None = Field(default=None, max_length=200)
    service: str | None = Field(default=None, max_length=160)
    query: str | None = Field(default=None, max_length=1000)
    volume: str | None = Field(default=None, max_length=160)
    crm: str | None = Field(default=None, max_length=120)
    status: str | None = Field(default=None, max_length=32)


class LeadStatusUpdate(BaseModel):
    """Admin payload to update lead pipeline status."""

    status: str = Field(..., min_length=1, max_length=32)


class LeadOut(BaseModel):
    """Serialized lead record."""

    id: int
    name: str
    phone: str
    email: str | None
    service: str | None
    query: str | None
    volume: str | None
    crm: str | None
    status: str
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


class SessionCreate(BaseModel):
    session_id: str = Field(..., min_length=1, max_length=128)
    ip_address: str | None = None
    country: str | None = None
    city: str | None = None
    device: str | None = None
    browser: str | None = None
    referrer: str | None = None
    utm_source: str | None = None
    utm_medium: str | None = None
    utm_campaign: str | None = None


class SessionUpdate(BaseModel):
    session_id: str = Field(..., min_length=1, max_length=128)
    scroll_depth: int = Field(default=0, ge=0, le=100)
    time_on_page: int = Field(default=0, ge=0)


class EventCreate(BaseModel):
    session_id: str = Field(..., min_length=1, max_length=128)
    event_type: str = Field(..., min_length=1, max_length=64)
    page_url: str | None = Field(default=None, max_length=255)


class ChatRequest(BaseModel):
    message: str = Field(..., min_length=1, max_length=2000)
    thread_id: str = Field(default="anonymous_thread", max_length=128)
