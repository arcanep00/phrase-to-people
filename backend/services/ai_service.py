import os
from groq import Groq

client = None


def get_client():
    global client
    if client is None:
        client = Groq(api_key=os.getenv("GROQ_API_KEY"))
    return client


def analyze_commenter(commenter: dict) -> dict:
    prompt = f"""You are an expert at identifying school education ecosystem professionals.

Analyze this LinkedIn profile and return a JSON object with:
1. "school_ecosystem_indicators": a list of matching labels from [consultant, former principal, director, owner, trustee, edu-entrepreneur, school network professional, works with multiple schools, school decision-maker relationship]
2. "relevance_score": a float between 0.0 and 1.0 based on how relevant this person is for school-network outreach
3. "explanation": one or two sentences explaining why this person matches or doesn't match

Profile:
Name: {commenter['name']}
Role: {commenter.get('current_role', 'N/A')}
Organisation: {commenter.get('organisation', 'N/A')}
Location: {commenter.get('location', 'N/A')}

Return only valid JSON, no extra text."""

    response = get_client().chat.completions.create(
        model="llama3-70b-8192",
        messages=[{"role": "user", "content": prompt}],
        temperature=0.2,
    )

    raw = response.choices[0].message.content.strip()

    try:
        result = json_parse(raw)
    except Exception:
        result = {
            "school_ecosystem_indicators": [],
            "relevance_score": 0.5,
            "explanation": raw[:200],
        }

    return result


def json_parse(text: str) -> dict:
    import json
    start = text.find("{")
    end = text.rfind("}") + 1
    return json.loads(text[start:end])
