# PropFlowy FastAPI Backend

Production Python FastAPI backend for PropFlowy's client audit bookings (`/leads`), visitor analytics (`/analytics/*`), AI chat (`/chat`), and instant Telegram/Email notifications.

## Features
- **PostgreSQL / Supabase ready** (`DATABASE_URL`) with automatic local **SQLite fallback** (`./propflowy.db`) when `DATABASE_URL` is empty.
- **Zero-drop lead capture:** Step 1 (`status: "partial"`) saves immediately and upgrades to `"complete"` when step 2 is submitted—preventing duplicate rows.
- **Instant Notifications:** Non-blocking background alerts via **Telegram Bot** and **Resend Email**.
- **Protected Admin Endpoints:** `GET /leads` and `PATCH /leads/{id}` require `X-API-Key` matching `ADMIN_API_KEY`.

## Local Setup

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
copy .env.example .env
uvicorn app.main:app --reload --port 8000
```

Verify health: `http://127.0.0.1:8000/health`

## Connect Supabase PostgreSQL
1. In Supabase Dashboard → **Connect** → copy the **Session Pooler** URI (`postgresql://postgres....`).
2. Paste it into `DATABASE_URL=` inside `backend/.env`.
3. Optionally run `supabase_schema.sql` in Supabase SQL Editor (tables are also auto-created on app startup).

## Connect Frontend (Vercel)
Set this environment variable in your Next.js / Vercel project (or `.env.local` locally):
```
NEXT_PUBLIC_API_URL=https://your-fastapi-domain.up.railway.app
```

## Deploy FastAPI (Railway / Render)
- **Root Directory:** `backend`
- **Build Command:** `pip install -r requirements.txt`
- **Start Command:** `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
- Add environment variables from `.env.example` (`DATABASE_URL`, `ALLOWED_ORIGINS`, `ADMIN_API_KEY`, etc.).
