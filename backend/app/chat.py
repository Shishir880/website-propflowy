import logging
import httpx

from .config import Settings

logger = logging.getLogger("propflowy.chat")

SYSTEM_PROMPT = (
    "You are PropFlowy's transparent automated assistant for real estate agents, "
    "brokerages, and property developers. Answer concisely and accurately without hype. "
    "Offers: (1) $149 one-time 48-Hour Lead Audit + First Live AI Flow, "
    "(2) $750 setup + $249/mo Full Lead-to-Viewing Automation System with 30-day bug-fix support, "
    "(3) Custom fixed-milestone Multi-Project Developer Architecture. "
    "Always invite serious inquiries to book a 15-minute diagnostic audit at /book."
)


def fallback_reply(message: str) -> str:
    """Grounded deterministic fallback when no LLM API key is configured."""
    q = message.lower()
    if any(k in q for k in ("price", "cost", "149", "750", "package", "fee")):
        return (
            "PropFlowy starts with a $149 one-time 48-Hour Lead Audit + First Live AI Flow. "
            "Full Lead-to-Viewing Automation is $750 setup + $249/mo (with 30-day bug-fix support), "
            "and multi-project developer setups are scoped on fixed milestones. Book a 15-min audit at /book."
        )
    if any(k in q for k in ("crm", "hubspot", "ghl", "salesforce", "pipedrive", "follow up boss")):
        return (
            "We integrate directly with HubSpot, GoHighLevel, Salesforce, Pipedrive, and Follow Up Boss, "
            "syncing WhatsApp, web chat, and portal leads with budget and viewing status automatically."
        )
    if any(k in q for k in ("whatsapp", "portal", "60", "book", "audit")):
        return (
            "Our systems respond to WhatsApp, portal, and website inquiries in under 60 seconds, "
            "qualify buyer budget and timeline, and book confirmed viewings onto your calendar. "
            "You can request a 15-minute diagnostic audit at /book."
        )
    return (
        "PropFlowy helps real estate agents, brokerages, and developers reduce operating costs "
        "and capture warm leads 24/7. Ask about pricing, CRM integrations, or book a 15-minute audit at /book."
    )


async def generate_chat_reply(message: str, settings: Settings) -> str:
    """Generate a reply via Gemini API if configured, otherwise use grounded fallback."""
    if not settings.gemini_api_key:
        return fallback_reply(message)

    url = (
        f"https://generativelanguage.googleapis.com/v1beta/models/"
        f"{settings.gemini_model}:generateContent"
    )
    payload = {
        "systemInstruction": {"parts": [{"text": SYSTEM_PROMPT}]},
        "contents": [{"role": "user", "parts": [{"text": message}]}],
        "generationConfig": {"temperature": 0.3, "maxOutputTokens": 300},
    }
    try:
        async with httpx.AsyncClient(timeout=12.0) as client:
            resp = await client.post(
                url,
                headers={"x-goog-api-key": settings.gemini_api_key},
                json=payload,
            )
            resp.raise_for_status()
            data = resp.json()
            text = (
                data.get("candidates", [{}])[0]
                .get("content", {})
                .get("parts", [{}])[0]
                .get("text", "")
                .strip()
            )
            return text or fallback_reply(message)
    except Exception as exc:
        logger.warning("Gemini API call failed, falling back: %s", exc)
        return fallback_reply(message)
