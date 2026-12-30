import os
import sys
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

BACKEND_DIR = Path(__file__).resolve().parents[1]
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))


@pytest.fixture()
def client(tmp_path, monkeypatch):
    db_path = tmp_path / "test_propflowy.db"
    monkeypatch.setenv("DATABASE_URL", f"sqlite:///{db_path}")
    monkeypatch.setenv("ADMIN_API_KEY", "test-secret-key")
    monkeypatch.setenv("TELEGRAM_BOT_TOKEN", "")
    monkeypatch.setenv("RESEND_API_KEY", "")

    from app.config import get_settings

    get_settings.cache_clear()

    # Re-import fresh app state bound to temp SQLite DB
    import importlib
    import app.database as db_mod
    import app.models as models_mod
    import app.main as main_mod

    importlib.reload(db_mod)
    importlib.reload(models_mod)
    importlib.reload(main_mod)

    with TestClient(main_mod.app) as test_client:
        yield test_client

    get_settings.cache_clear()


def test_health(client: TestClient):
    res = client.get("/health")
    assert res.status_code == 200
    assert res.json() == {"status": "ok", "database": "sqlite"}


def test_partial_then_complete_lead_upgrades_row(client: TestClient):
    step1 = client.post(
        "/leads",
        json={"name": "Tariq Hasan", "phone": "+971501234567", "status": "partial"},
    )
    assert step1.status_code == 201
    lead_id = step1.json()["id"]
    assert step1.json()["status"] == "partial"

    step2 = client.post(
        "/leads",
        json={
            "name": "Tariq Hasan",
            "phone": "+971501234567",
            "email": "tariq@crestline.ae",
            "service": "Real Estate Business Audit",
            "query": "Monthly Inquiries: 51-200",
            "volume": "Real Estate Brokerage",
            "crm": "Audit Requested",
        },
    )
    assert step2.status_code == 201
    body = step2.json()
    assert body["id"] == lead_id
    assert body["status"] == "complete"
    assert body["email"] == "tariq@crestline.ae"


def test_admin_leads_auth_and_update(client: TestClient):
    client.post(
        "/leads",
        json={"name": "Sara", "phone": "+15550101", "email": "sara@realty.com"},
    )

    unauth = client.get("/leads")
    assert unauth.status_code == 401

    auth = client.get("/leads", headers={"X-API-Key": "test-secret-key"})
    assert auth.status_code == 200
    leads = auth.json()
    assert len(leads) == 1
    lead_id = leads[0]["id"]

    patched = client.patch(
        f"/leads/{lead_id}",
        headers={"X-API-Key": "test-secret-key"},
        json={"status": "booked"},
    )
    assert patched.status_code == 200
    assert patched.json()["status"] == "booked"


def test_analytics_and_chat_endpoints(client: TestClient):
    s_res = client.post(
        "/analytics/session",
        json={"session_id": "sess-123", "device": "Desktop"},
    )
    assert s_res.status_code == 201

    u_res = client.put(
        "/analytics/session",
        json={"session_id": "sess-123", "scroll_depth": 75, "time_on_page": 42},
    )
    assert u_res.status_code == 200

    e_res = client.post(
        "/analytics/event",
        json={"session_id": "sess-123", "event_type": "pageview", "page_url": "/"},
    )
    assert e_res.status_code == 201

    c_res = client.post(
        "/chat",
        json={"message": "What is included in the $149 Audit?", "thread_id": "sess-123"},
    )
    assert c_res.status_code == 200
    assert "$149" in c_res.text
