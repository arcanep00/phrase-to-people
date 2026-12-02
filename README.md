# LinkedIn Influencer Discovery Tool

![MIT License](https://img.shields.io/badge/license-MIT-green?style=flat-square) ![Python](https://img.shields.io/badge/Python-3.11+-blue?style=flat-square&logo=python&logoColor=white) ![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js) ![Groq](https://img.shields.io/badge/Groq-LLaMA3-orange?style=flat-square) ![FastAPI](https://img.shields.io/badge/FastAPI-green?style=flat-square&logo=fastapi&logoColor=white)

You type a phrase. It finds LinkedIn posts on that topic, pulls out everyone engaging with them, and ranks them by relevance to the school education space — scored and explained by an LLM, exportable in one click.

> Built for the [EDXSO](https://edxso.com) AI Intern Assignment.

---

## How it works

1. Enter a phrase like `"K12 B2B Sales"`
2. Five relevant LinkedIn posts are fetched
3. All commenters are extracted and de-duplicated
4. [Groq](https://console.groq.com) LLM scores each profile concurrently for school-ecosystem relevance
5. Results come back ranked, with a one-line reason per person
6. Export as CSV or JSON whenever you're ready

---

## Stack

| Layer | Tech |
|---|---|
| Backend | [Python](https://python.org) · [FastAPI](https://fastapi.tiangolo.com) · [Pydantic](https://docs.pydantic.dev) |
| AI | [Groq API](https://console.groq.com) — `llama-3.3-70b-versatile` |
| Frontend | [Next.js 14](https://nextjs.org) · [React](https://react.dev) · [Tailwind CSS](https://tailwindcss.com) |
| Export | CSV · JSON |

---

## Setup

### Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate        # Windows
source venv/bin/activate     # macOS / Linux

pip install -r requirements.txt
cp .env.example .env         # add your GROQ_API_KEY
uvicorn main:app --reload
```

Runs at `http://localhost:8000`. Requires Python 3.11+.

### Frontend

```bash
cd frontend
cp .env.local.example .env.local
npm install
npm run dev
```

Runs at `http://localhost:3000`.

---

## Environment variables

**Backend `.env`**

| Variable | Required | Notes |
|---|---|---|
| `GROQ_API_KEY` | Yes | From [console.groq.com](https://console.groq.com) |
| `ALLOWED_ORIGINS` | No | CORS origins, default: `http://localhost:3000` |

**Frontend `.env.local`**

| Variable | Default |
|---|---|
| `NEXT_PUBLIC_API_URL` | `http://localhost:8000/api` |

---

## Data note

Ships with a clearly labelled test dataset (`backend/data/test_dataset.json`) — realistic but fictional profiles. LinkedIn has no public API for post search or comment retrieval, so production use would need an [official LinkedIn API](https://developer.linkedin.com), a licensed provider like [Proxycurl](https://nubela.co/proxycurl), or user-supplied post URLs.

---

## License

[MIT](./LICENSE) © 2025 EDXSO
