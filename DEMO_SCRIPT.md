# Demo Script — 3 Minutes

---

## [0:00 – 0:20] Open with the problem

*Screen: blank or just your face*

"Finding the right people in the school education space — the principals, the trustees, the consultants who actually influence buying decisions — it takes hours. You go through LinkedIn posts, scroll through comments, open profiles one by one, try to figure out if this person is relevant or not. It's slow, it's manual, and most of that time is wasted on people who aren't a fit at all.

This tool automates that entire process. Let me show you how."

---

## [0:20 – 0:45] Show the UI

*Screen: open the live app — school-influencer-discovery.vercel.app*

"This is the full application, deployed and live. One input. You type a phrase — the topic you want to find posts about — and hit Search.

I'll use the demo phrase from the assignment: **K12 B2B Sales**."

*Type it in. Hit Search. Let it load.*

"While it's running — behind the scenes, the backend is filtering posts from the dataset, pulling out every person who engaged with them, de-duplicating across posts, and sending all of them through an LLM concurrently for analysis. All of that happens in a single request."

---

## [0:45 – 1:30] Walk through the results

*Screen: results have loaded — scroll slowly*

"So here are the five posts — each one has the URL, the author, the date, and a short snippet of what it was about. These are the posts the tool found relevant to the phrase.

And below that — these are the people who commented on those posts, ranked by relevance to the school education ecosystem."

*Point to the top result*

"This person at the top — school consultant, worked with multiple school networks — the model scored them 0.91. The explanation says why, in plain English, right there next to the score.

Scroll down a bit — you'll see the scores drop off. Someone in general B2B sales with no education context scores around 0.2. The model flagged them as an unlikely fit, and you can see the reason."

*Pause briefly*

"This is the key difference from keyword matching. A 'Director of Academic Excellence' doesn't have the word 'school' in their title — but the LLM knows what that role means, and it scores them accordingly. That's why we used LLaMA3 through Groq instead of building a rule-based filter."

---

## [1:30 – 2:00] Show export and traceability

*Screen: click Export CSV*

"Every result is exportable. CSV and JSON both. The export includes the commenter's name, LinkedIn URL, role, organisation, relevance score, and — importantly — which post URLs they commented on. So you have full traceability: phrase, to posts, to people."

*Open the downloaded file briefly if possible*

"That post-to-commenter link is there because outreach teams need to know the context. It's not just 'this person is relevant' — it's 'this person engaged with this specific conversation about K12 B2B Sales on this date.'"

---

## [2:00 – 2:30] Quick architecture beat

*Screen: show the GitHub repo or the TECHNICAL_NOTE.md*

"The architecture is straightforward. FastAPI backend, Next.js frontend, deployed independently. The ranking is fully LLM-based — no embeddings, no cosine similarity. The model reads each commenter's professional context and returns a score, indicators, and an explanation in one structured JSON call.

All calls go out concurrently, so the total wait time doesn't stack with the number of commenters.

On data: LinkedIn doesn't offer a public API for this kind of search, so the tool runs on a clearly labelled test dataset with realistic but fictional profiles. The pipeline itself is production-ready — only the data layer would need to change."

---

## [2:30 – 3:00] Close

*Screen: back to the results, or just your face*

"So to summarise — you give it a phrase, it finds the posts, extracts who's engaging, scores every person by how relevant they actually are to the school ecosystem, and gives you an export you can act on immediately.

The GitHub repo has the full source, README, and a technical note covering the architecture and ranking approach in detail.

That's it."

---

> **Tips before recording:**
> - Do one dry run first — not to memorize it, just to feel the pacing
> - Let the loading happen on screen, don't cut it — it shows the tool is real
> - Scroll slowly on the results table, give the viewer time to read a score or two
> - You don't have to follow this word for word — if something feels unnatural, say it your way
