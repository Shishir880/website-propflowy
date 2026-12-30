import html
import logging
import httpx

from .config import Settings

logger = logging.getLogger("propflowy.notifications")


def _format_telegram_text(lead: dict) -> str:
    tag = "🟡 Partial Lead (Step 1)" if lead.get("status") == "partial" else "🟢 New Client Audit Booking"
    lines = [
        f"<b>{tag}</b>",
        f"<b>Name:</b> {html.escape(str(lead.get('name', '-')))}",
        f"<b>Phone/WhatsApp:</b> {html.escape(str(lead.get('phone', '-')))}",
    ]
    if lead.get("email"):
        lines.append(f"<b>Email:</b> {html.escape(str(lead['email']))}")
    if lead.get("volume"):
        lines.append(f"<b>Business Type:</b> {html.escape(str(lead['volume']))}")
    if lead.get("query"):
        lines.append(f"<b>Volume/Query:</b> {html.escape(str(lead['query']))}")
    if lead.get("service"):
        lines.append(f"<b>Service:</b> {html.escape(str(lead['service']))}")
    return "\n".join(lines)


def _format_email_html(lead: dict) -> str:
    rows = [
        ("Status", lead.get("status", "-")),
        ("Name", lead.get("name", "-")),
        ("Phone / WhatsApp", lead.get("phone", "-")),
        ("Email", lead.get("email") or "-"),
        ("Business Type", lead.get("volume") or "-"),
        ("Inquiries / Notes", lead.get("query") or "-"),
        ("Service", lead.get("service") or "-"),
    ]
    row_html = "".join(
        f"<tr><td style='padding:6px 12px;border:1px solid #e5e7eb;font-weight:600'>{html.escape(k)}</td>"
        f"<td style='padding:6px 12px;border:1px solid #e5e7eb'>{html.escape(str(v))}</td></tr>"
        for k, v in rows
    )
    return (
        "<div style='font-family:Arial,sans-serif;max-width:560px'>"
        "<h2>PropFlowy Client Booking Alert</h2>"
        f"<table style='border-collapse:collapse;width:100%'>{row_html}</table>"
        "</div>"
    )


async def notify_new_lead(lead: dict, settings: Settings) -> None:
    """Send non-blocking Telegram and Resend email alerts for new leads."""
    if lead.get("status") == "partial" and not settings.notify_partial_leads:
        return

    async with httpx.AsyncClient(timeout=6.0) as client:
        if settings.telegram_bot_token and settings.telegram_chat_id:
            try:
                tg_url = f"https://api.telegram.org/bot{settings.telegram_bot_token}/sendMessage"
                resp = await client.post(
                    tg_url,
                    json={
                        "chat_id": settings.telegram_chat_id,
                        "text": _format_telegram_text(lead),
                        "parse_mode": "HTML",
                    },
                )
                resp.raise_for_status()
            except Exception as exc:
                logger.warning("Telegram notification failed: %s", exc)

        if settings.resend_api_key and settings.notify_email:
            try:
                subject_prefix = (
                    "Partial Lead" if lead.get("status") == "partial" else "New Audit Booking"
                )
                resp = await client.post(
                    "https://api.resend.com/emails",
                    headers={"Authorization": f"Bearer {settings.resend_api_key}"},
                    json={
                        "from": settings.from_email,
                        "to": [settings.notify_email],
                        "subject": f"[PropFlowy] {subject_prefix}: {lead.get('name', 'Client')}",
                        "html": _format_email_html(lead),
                    },
                )
                resp.raise_for_status()
            except Exception as exc:
                logger.warning("Resend email notification failed: %s", exc)
