import io
import csv
import json
from fastapi import APIRouter
from fastapi.responses import StreamingResponse
from models.schemas import SearchRequest, SearchResponse
from services.ranking_service import run_pipeline

router = APIRouter()


@router.post("/search", response_model=SearchResponse)
async def search(request: SearchRequest):
    posts, ranked = await run_pipeline(request.phrase)
    return SearchResponse(phrase=request.phrase, posts=posts, ranked_commenters=ranked)


@router.post("/export/csv")
async def export_csv(request: SearchRequest):
    posts, ranked = await run_pipeline(request.phrase)
    post_map = {p.post_id: p.url for p in posts}

    buf = io.StringIO()
    writer = csv.DictWriter(buf, fieldnames=[
        "name", "linkedin_url", "current_role", "organisation",
        "location", "commented_on_posts", "school_ecosystem_indicators",
        "relevance_score", "explanation",
    ])
    writer.writeheader()
    for c in ranked:
        writer.writerow({
            "name": c.name,
            "linkedin_url": c.linkedin_url,
            "current_role": c.current_role or "",
            "organisation": c.organisation or "",
            "location": c.location or "",
            "commented_on_posts": " | ".join([post_map.get(pid, pid) for pid in c.commented_on]),
            "school_ecosystem_indicators": ", ".join(c.school_ecosystem_indicators),
            "relevance_score": c.relevance_score,
            "explanation": c.explanation,
        })
    buf.seek(0)

    return StreamingResponse(
        io.BytesIO(buf.getvalue().encode()),
        media_type="text/csv",
        headers={"Content-Disposition": "attachment; filename=influencers.csv"},
    )


@router.post("/export/json")
async def export_json(request: SearchRequest):
    posts, ranked = await run_pipeline(request.phrase)

    output = {
        "phrase": request.phrase,
        "posts": [p.model_dump() for p in posts],
        "ranked_commenters": [c.model_dump() for c in ranked],
    }

    return StreamingResponse(
        io.BytesIO(json.dumps(output, indent=2, ensure_ascii=False).encode()),
        media_type="application/json",
        headers={"Content-Disposition": "attachment; filename=influencers.json"},
    )
