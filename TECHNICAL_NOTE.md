# Technical Note

## What this is

A tool that takes a search phrase, finds LinkedIn posts on that topic, and surfaces the people engaging with them — ranked by how relevant they are to the school education ecosystem. The idea is to cut out the manual work of going through post comments one by one and trying to figure out who's worth reaching out to.

---

## Architecture

Two separate services, both lightweight.

The **backend** is a FastAPI app. It handles the search pipeline, runs the AI analysis, and serves the results. It also exposes export endpoints for CSV and JSON.

The **frontend** is a Next.js 14 app. Single page — search input, post cards, ranked commenter table, export buttons. No state management library, just React's `useState` talking to the backend over HTTP.

They're decoupled. The frontend only knows about the backend URL from an environment variable, so the two can be deployed independently.

---

## How the pipeline works

When a phrase comes in, the backend runs five steps in sequence:

**1. Post filtering**
The dataset has 5 posts. The pipeline checks each post's snippet and author text against the words in the phrase. If any word matches, that post is included. If nothing matches at all, all posts are returned — a fallback so the tool always returns something.

**2. Commenter extraction**
Each commenter in the dataset carries a list of post IDs they commented on. The pipeline picks commenters who appeared on at least one of the matched posts, then de-duplicates by LinkedIn URL. So if someone commented on three posts, they appear once.

**3. AI analysis**
Every commenter goes through Groq's LLaMA 3.3 70B Versatile model (`llama-3.3-70b-versatile`). The calls are made concurrently with `asyncio.gather` — not one by one — so it doesn't matter how many commenters there are, the total wait time is roughly the slowest single call.

The prompt asks the model to return three things: a list of school-ecosystem indicators that apply (e.g. consultant, former principal, school owner), a relevance score from 0.0 to 1.0, and one sentence explaining why that person does or doesn't fit.

The scoring guide in the prompt is explicit:
- 0.8–1.0 → directly in the school ecosystem (principal, trustee, school owner, education consultant)
- 0.5–0.79 → adjacent (edtech, school partnerships, curriculum)
- 0.0–0.49 → unlikely fit

Temperature is set to 0.1 to keep scores consistent across runs.

**4. Ranking**
Results are sorted by `relevance_score` descending. No secondary sort, no weights — just the score the LLM returned.

**5. Caching**
The pipeline result is cached in memory keyed by the lowercased phrase. So if the same phrase comes in twice within a session, the backend skips the AI calls and returns the cached result instantly.

---

## AI and ranking approach

The ranking is fully LLM-based. There are no embeddings, no cosine similarity, no TF-IDF. The model reads a person's role, organisation, location, and engagement count, and decides how well they fit the school education space based on its training knowledge of what those roles actually mean.

This approach works well for the problem. School-ecosystem relevance isn't about keyword overlap — a "Director of Academic Excellence" and a "School Trustee" are both highly relevant even if neither uses the word "school" in their title. An LLM understands that; a keyword matcher doesn't.

The tradeoff is that LLM scores aren't perfectly reproducible across different models or temperatures. At temperature 0.1 the variance is low but not zero.

---

## Data retrieval

LinkedIn doesn't offer a public API for phrase-based post search or comment retrieval, and the assignment's constraints rule out unauthorised scraping. So the tool uses a clearly labelled test dataset — `backend/data/test_dataset.json` — with realistic but fictional profiles.

The dataset has 5 posts (each with a URL, author, date, and snippet) and a set of commenters (each with a name, LinkedIn URL, role, organisation, location, and the post IDs they commented on).

For a production version, the compliant paths would be:
- A licensed third-party provider like Proxycurl
- Official LinkedIn APIs where permitted
- User-supplied post URLs with manual or automated comment collection

The pipeline code doesn't need to change for any of these — only the data layer would.

---

## Export and traceability

Both CSV and JSON exports include a `commented_on_posts` field that maps each commenter back to the post URLs they engaged with. So there's a full chain: phrase → posts → commenters → analysis → export.

---

## Limitations

- **Test data only.** The dataset has a fixed set of posts and commenters. It doesn't update and doesn't reflect real LinkedIn activity.
- **In-memory cache.** The cache lives in the server process. It resets on restart and doesn't persist across deploys.
- **Score variance.** LLM scores are consistent but not identical across runs. For a production ranking system, you'd want to cache scores per commenter profile, not per phrase.
- **No authentication.** The API has no auth layer. Fine for a demo, not for production.

---

## Setup

See the [README](./README.md) for local setup and environment variables.

Live demo: [school-influencer-discovery.vercel.app](https://school-influencer-discovery.vercel.app)
