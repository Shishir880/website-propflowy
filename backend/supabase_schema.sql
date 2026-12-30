-- Optional: Run in Supabase SQL Editor if you prefer explicit schema setup.
-- Note: FastAPI also creates these tables automatically on startup via SQLAlchemy.

create table if not exists public.leads (
  id bigserial primary key,
  name varchar(160) not null,
  phone varchar(64) not null,
  email varchar(200),
  service varchar(160),
  query text,
  volume varchar(160),
  crm varchar(120),
  status varchar(32) not null default 'complete',
  source_ip varchar(64),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_leads_phone on public.leads (phone);

create table if not exists public.analytics_sessions (
  session_id varchar(128) primary key,
  ip_address varchar(64),
  country varchar(100),
  city varchar(100),
  device varchar(32),
  browser varchar(120),
  referrer varchar(255),
  utm_source varchar(120),
  utm_medium varchar(120),
  utm_campaign varchar(120),
  scroll_depth integer not null default 0,
  time_on_page integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.analytics_events (
  id bigserial primary key,
  session_id varchar(128) not null,
  event_type varchar(64) not null,
  page_url varchar(255),
  created_at timestamptz not null default now()
);

create index if not exists idx_analytics_events_session_id
  on public.analytics_events (session_id);
