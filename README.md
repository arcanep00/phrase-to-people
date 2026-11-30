# LinkedIn Influencer Discovery Tool

You type a phrase. It finds LinkedIn posts on that topic, pulls out everyone engaging with them, and ranks them by relevance to the school education space — scored and explained by an LLM, exportable in one click.

Built for the EDXSO AI Intern Assignment.

---

## How it works

1. Enter a phrase like `"K12 B2B Sales"`
2. Five relevant LinkedIn posts are fetched
3. All commenters are extracted and de-duplicated
4. Groq LLM scores each profile concurrently for school-ecosystem relevance
5. Results come back ranked, with a one-line reason per person
6. Export as CSV or JSON whenever you're ready

---

## Stack

| Layer | Tech |
|---|---|
| Backend | Python, FastAPI, Pydantic |
| AI | Groq API — `llama3-70b-8192` |
| Frontend | Next.js 14, React, Tailwind CSS |
| Export | Pandas (CSV), JSON |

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
| `GROQ_API_KEY` | Yes | From console.groq.com |
| `ALLOWED_ORIGINS` | No | CORS origins, default: `http://localhost:3000` |

**Frontend `.env.local`**

| Variable | Default |
|---|---|
| `NEXT_PUBLIC_API_URL` | `http://localhost:8000/api` |

---

## Data note

The tool ships with a clearly labelled test dataset (`backend/data/test_dataset.json`) — realistic but fictional profiles. LinkedIn has no public API for post search or comment retrieval, so production use would need an official LinkedIn API, a licensed provider like Proxycurl, or user-supplied post URLs.

---

## License

MIT © 2025 EDXSO

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
