from contextlib import asynccontextmanager
import secrets
from fastapi import BackgroundTasks, Depends, FastAPI, Header, HTTPException, Request, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from sqlalchemy import desc, select
from sqlalchemy.orm import Session

from .chat import generate_chat_reply
from .config import Settings, get_settings
from .database import Base, engine, get_db
from .models import AnalyticsEvent, AnalyticsSession, Lead
from .notifications import notify_new_lead
from .schemas import (
    ChatRequest,
    EventCreate,
    LeadCreate,
    LeadOut,
    LeadStatusUpdate,
    SessionCreate,
    SessionUpdate,
)


@asynccontextmanager
async def lifespan(_: FastAPI):
    Base.metadata.create_all(bind=engine)
    yield


settings = get_settings()
app = FastAPI(
    title="PropFlowy Backend API",
    version="1.0.0",
    description="Client audit bookings, CRM lead persistence, notifications, and AI chat API.",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "PATCH", "OPTIONS"],
    allow_headers=["*"],
)


def _require_admin(
    x_api_key: str | None = Header(default=None),
    cfg: Settings = Depends(get_settings),
) -> None:
    if not cfg.admin_api_key:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="ADMIN_API_KEY is not configured on the server.",
        )
    if not x_api_key or not secrets.compare_digest(x_api_key, cfg.admin_api_key):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or missing X-API-Key.",
        )


@app.get("/health")
def health_check(cfg: Settings = Depends(get_settings)):
    db_kind = "sqlite" if cfg.sqlalchemy_database_url.startswith("sqlite") else "postgresql"
    return {"status": "ok", "database": db_kind}


@app.post("/leads", response_model=LeadOut, status_code=status.HTTP_201_CREATED)
def create_or_complete_lead(
    payload: LeadCreate,
    request: Request,
    background_tasks: BackgroundTasks,
    db: Session = Depends(get_db),
    cfg: Settings = Depends(get_settings),
):
    """Capture step-1 partial leads and upgrade them on step-2 completion."""
    incoming_status = (payload.status or "complete").strip().lower()
    client_ip = request.client.host if request.client else None

    lead: Lead | None = None
    if incoming_status != "partial":
        stmt = (
            select(Lead)
            .where(Lead.phone == payload.phone, Lead.status == "partial")
            .order_by(desc(Lead.created_at))
            .limit(1)
        )
        lead = db.execute(stmt).scalar_one_or_none()

    if lead is not None:
        lead.name = payload.name
        lead.email = payload.email
        lead.service = payload.service
        lead.query = payload.query
        lead.volume = payload.volume
        lead.crm = payload.crm
        lead.status = incoming_status
        lead.source_ip = client_ip or lead.source_ip
    else:
        lead = Lead(
            name=payload.name,
            phone=payload.phone,
            email=payload.email,
            service=payload.service,
            query=payload.query,
            volume=payload.volume,
            crm=payload.crm,
            status=incoming_status,
            source_ip=client_ip,
        )
        db.add(lead)

    db.commit()
    db.refresh(lead)

    lead_snapshot = {
        "id": lead.id,
        "name": lead.name,
        "phone": lead.phone,
        "email": lead.email,
        "service": lead.service,
        "query": lead.query,
        "volume": lead.volume,
        "crm": lead.crm,
        "status": lead.status,
    }
    background_tasks.add_task(notify_new_lead, lead_snapshot, cfg)
    return lead


@app.get("/leads", response_model=list[LeadOut], dependencies=[Depends(_require_admin)])
def list_leads(
    limit: int = 50,
    lead_status: str | None = None,
    db: Session = Depends(get_db),
):
    """Protected endpoint for reviewing captured booking leads."""
    stmt = select(Lead).order_by(desc(Lead.created_at)).limit(min(max(limit, 1), 200))
    if lead_status:
        stmt = stmt.where(Lead.status == lead_status)
    return list(db.execute(stmt).scalars().all())


@app.patch(
    "/leads/{lead_id}",
    response_model=LeadOut,
    dependencies=[Depends(_require_admin)],
)
def update_lead_status(
    lead_id: int,
    payload: LeadStatusUpdate,
    db: Session = Depends(get_db),
):
    lead = db.get(Lead, lead_id)
    if lead is None:
        raise HTTPException(status_code=404, detail="Lead not found.")
    lead.status = payload.status.strip()
    db.commit()
    db.refresh(lead)
    return lead


@app.post("/analytics/session", status_code=status.HTTP_201_CREATED)
def create_session(payload: SessionCreate, db: Session = Depends(get_db)):
    existing = db.get(AnalyticsSession, payload.session_id)
    if existing is None:
        session_row = AnalyticsSession(**payload.model_dump())
        db.add(session_row)
        db.commit()
    return {"ok": True}


@app.put("/analytics/session")
def update_session(payload: SessionUpdate, db: Session = Depends(get_db)):
    existing = db.get(AnalyticsSession, payload.session_id)
    if existing is not None:
        existing.scroll_depth = max(existing.scroll_depth, payload.scroll_depth)
        existing.time_on_page = max(existing.time_on_page, payload.time_on_page)
        db.commit()
    return {"ok": True}


@app.post("/analytics/event", status_code=status.HTTP_201_CREATED)
def create_event(payload: EventCreate, db: Session = Depends(get_db)):
    event_row = AnalyticsEvent(**payload.model_dump())
    db.add(event_row)
    db.commit()
    return {"ok": True}


@app.post("/chat")
async def chat_endpoint(
    payload: ChatRequest,
    cfg: Settings = Depends(get_settings),
):
    """Streaming plain-text endpoint compatible with AIChatbot.tsx reader."""
    reply_text = await generate_chat_reply(payload.message, cfg)

    async def _stream():
        yield reply_text.encode("utf-8")

    return StreamingResponse(_stream(), media_type="text/plain; charset=utf-8")
