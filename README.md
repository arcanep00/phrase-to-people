# LinkedIn Influencer Discovery Tool

An AI-powered tool that takes a search phrase, finds relevant LinkedIn posts on that topic, extracts the people engaging with them, and ranks them by relevance to the school education ecosystem.

Built for EDXSO AI Intern Assignment.

---

## How it works

1. You enter a phrase (e.g. "K12 B2B Sales")
2. The tool fetches 5 relevant LinkedIn posts on that topic
3. It extracts all commenters across those posts (de-duplicated)
4. Groq LLM analyzes each commenter's profile for school-ecosystem indicators
5. Everyone gets a relevance score and explanation
6. Results are ranked and exportable as CSV or JSON

---

## Project Structure

```
linkedin-influencer-tool/
├── backend/          # FastAPI backend
│   ├── main.py
│   ├── routes/
│   ├── services/
│   ├── models/
│   └── data/         # Test dataset (clearly labelled)
└── frontend/         # Next.js frontend
    ├── app/
    └── components/
```

---

## Setup

### Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate        # Windows
pip install -r requirements.txt
cp .env.example .env
# Add your GROQ_API_KEY to .env
uvicorn main:app --reload
```

Backend runs at: http://localhost:8000

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: http://localhost:3000

---

## Data Note

This tool currently uses a clearly labelled test dataset (`backend/data/test_dataset.json`) with realistic but fictional profiles.

LinkedIn does not offer a public API for phrase-based post search or comment retrieval. For production use, one of these compliant paths would be needed:
- Official LinkedIn APIs (where permitted)
- A licensed third-party provider (e.g. Proxycurl)
- User-supplied post URLs

---

## Tech Stack

| Layer | Technology |
|---|---|
| Backend | Python, FastAPI, Pydantic |
| AI / LLM | Groq API (llama3-70b-8192) |
| Frontend | Next.js 14, React, Tailwind CSS |
| Export | Pandas (CSV), JSON |
| Auth/Config | python-dotenv |
