from fastapi import APIRouter
from fastapi.responses import StreamingResponse
from models.schemas import SearchRequest, SearchResponse, Post, Commenter, RankedCommenter
from services.data_service import get_posts, get_commenters
from services.ai_service import analyze_commenter
import pandas as pd
import io

router = APIRouter()


@router.post("/search", response_model=SearchResponse)
def search(request: SearchRequest):
    posts_raw = get_posts()
    commenters_raw = get_commenters()

    posts = [Post(**p) for p in posts_raw]

    ranked = []
    for c in commenters_raw:
        analysis = analyze_commenter(c)
        ranked.append(RankedCommenter(
            name=c["name"],
            linkedin_url=c["linkedin_url"],
            current_role=c.get("current_role"),
            organisation=c.get("organisation"),
            location=c.get("location"),
            commented_on=c["commented_on"],
            school_ecosystem_indicators=analysis.get("school_ecosystem_indicators", []),
            relevance_score=analysis.get("relevance_score", 0.0),
            explanation=analysis.get("explanation", ""),
        ))

    ranked.sort(key=lambda x: x.relevance_score, reverse=True)

    return SearchResponse(phrase=request.phrase, posts=posts, ranked_commenters=ranked)


@router.post("/export/csv")
def export_csv(request: SearchRequest):
    posts_raw = get_posts()
    commenters_raw = get_commenters()

    post_map = {p["post_id"]: p["url"] for p in posts_raw}

    rows = []
    for c in commenters_raw:
        analysis = analyze_commenter(c)
        rows.append({
            "name": c["name"],
            "linkedin_url": c["linkedin_url"],
            "current_role": c.get("current_role", ""),
            "organisation": c.get("organisation", ""),
            "location": c.get("location", ""),
            "commented_on_posts": " | ".join([post_map.get(pid, pid) for pid in c["commented_on"]]),
            "school_ecosystem_indicators": ", ".join(analysis.get("school_ecosystem_indicators", [])),
            "relevance_score": analysis.get("relevance_score", 0.0),
            "explanation": analysis.get("explanation", ""),
        })

    rows.sort(key=lambda x: x["relevance_score"], reverse=True)

    df = pd.DataFrame(rows)
    output = io.StringIO()
    df.to_csv(output, index=False)
    output.seek(0)

    return StreamingResponse(
        io.BytesIO(output.getvalue().encode()),
        media_type="text/csv",
        headers={"Content-Disposition": "attachment; filename=influencers.csv"},
    )


@router.post("/export/json")
def export_json(request: SearchRequest):
    result = search(request)
    import json
    output = json.dumps(result.model_dump(), indent=2, ensure_ascii=False)
    return StreamingResponse(
        io.BytesIO(output.encode()),
        media_type="application/json",
        headers={"Content-Disposition": "attachment; filename=influencers.json"},
    )
