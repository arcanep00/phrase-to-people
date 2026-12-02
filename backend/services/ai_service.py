import os
import json
import asyncio
import logging
from groq import AsyncGroq

logger = logging.getLogger(__name__)

_client = None


def get_client():
    global _client
    if _client is None:
        _client = AsyncGroq(api_key=os.getenv("GROQ_API_KEY"))
    return _client


async def analyze_commenter(commenter: dict) -> dict:
    post_count = len(commenter.get("commented_on", []))

    prompt = f"""You are an expert at identifying professionals relevant to the school education ecosystem.

Analyze this LinkedIn profile and return a JSON object with exactly these three keys:
- "school_ecosystem_indicators": array of strings, pick only what applies from: consultant, former principal, director, owner, trustee, edu-entrepreneur, school network professional, works with multiple schools, school decision-maker relationship
- "relevance_score": float between 0.0 and 1.0
- "explanation": one clear sentence on why this person is or isn't relevant for school-network outreach

Profile:
- Name: {commenter['name']}
- Role: {commenter.get('current_role', 'N/A')}
- Organisation: {commenter.get('organisation', 'N/A')}
- Location: {commenter.get('location', 'N/A')}
- Engaged on {post_count} post(s) about K12 B2B Sales

Scoring guide:
- 0.8–1.0: directly in school ecosystem (principal, trustee, school owner, education consultant)
- 0.5–0.79: adjacent (edtech, school partnerships, curriculum)
- 0.0–0.49: unlikely fit (general sales, unrelated field)

Return only valid JSON."""

    try:
        response = await get_client().chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[{"role": "user", "content": prompt}],
            temperature=0.1,
        )
        raw = response.choices[0].message.content.strip()
        return _parse_json(raw)
    except Exception as e:
        logger.error("Groq analysis failed for %s: %s: %s", commenter.get("name"), type(e).__name__, e)
        return {
            "school_ecosystem_indicators": [],
            "relevance_score": 0.0,
            "explanation": f"Analysis unavailable. ({type(e).__name__})",
        }


async def analyze_all(commenters: list[dict]) -> list[dict]:
    tasks = [analyze_commenter(c) for c in commenters]
    return await asyncio.gather(*tasks)


def _parse_json(text: str) -> dict:
    start = text.find("{")
    end = text.rfind("}") + 1
    if start == -1 or end == 0:
        raise ValueError("No JSON found")
    return json.loads(text[start:end])
