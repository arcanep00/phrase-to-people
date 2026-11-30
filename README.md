# LinkedIn Influencer Discovery Tool

An AI-powered tool that takes a search phrase, finds relevant LinkedIn posts on that topic, extracts the people engaging with them, and ranks them by relevance to the school education ecosystem.

Built for EDXSO AI Intern Assignment.

---

## How it works

1. You enter a phrase (e.g. "K12 B2B Sales")
2. The tool fetches 5 relevant LinkedIn posts on that topic
3. It extracts all commenters across those posts (de-duplicated)
4. Groq LLM analyzes each commenter's profile concurrently for school-ecosystem indicators
5. Everyone gets a relevance score and a one-line explanation
6. Results are ranked and exportable as CSV or JSON

---

## Project Structure

```
linkedin-influencer-tool/
├── backend/
│   ├── main.py                  # FastAPI app, CORS, startup check
│   ├── routes/search.py         # /search, /export/csv, /export/json
│   ├── services/
│   │   ├── ai_service.py        # Groq async LLM calls
│   │   ├── ranking_service.py   # pipeline, phrase filtering, cache
│   │   └── data_service.py      # test dataset loader
│   ├── models/schemas.py        # Pydantic models
│   ├── data/test_dataset.json   # clearly labelled test data
│   ├── requirements.txt
│   └── .env.example
└── frontend/
    ├── app/
    │   ├── page.tsx             # main search page
    │   └── layout.tsx
    ├── components/
    │   ├── ResultsTable.tsx     # ranked commenters table with score bar
    │   ├── PostCard.tsx         # individual post card
    │   └── Skeleton.tsx         # loading state
    ├── types.ts                 # shared TypeScript types
    └── .env.local.example
```

---

## Setup

### Backend

```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate

# macOS / Linux
source venv/bin/activate

pip install -r requirements.txt

cp .env.example .env
# Add your GROQ_API_KEY to .env

uvicorn main:app --reload
```

Backend runs at: http://localhost:8000

> Note: Requires Python 3.11+. Tested on Python 3.14.

### Frontend

```bash
cd frontend
cp .env.local.example .env.local
npm install
npm run dev
```

Frontend runs at: http://localhost:3000

---

## Environment Variables

### Backend `.env`

| Variable | Required | Description |
|---|---|---|
| `GROQ_API_KEY` | Yes | Your Groq API key |
| `ALLOWED_ORIGINS` | No | Comma-separated CORS origins (default: `http://localhost:3000`) |

### Frontend `.env.local`

| Variable | Default | Description |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | `http://localhost:8000/api` | Backend URL |

---

## Data Note

This tool uses a clearly labelled test dataset (`backend/data/test_dataset.json`) with realistic but fictional profiles.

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
| Config | python-dotenv |
