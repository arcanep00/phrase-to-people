from services.data_service import get_posts, get_commenters
from services.ai_service import analyze_commenter
from models.schemas import Post, RankedCommenter


def run_pipeline(phrase: str) -> tuple[list[Post], list[RankedCommenter]]:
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
            school_ecosystem_indicators=analysis["school_ecosystem_indicators"],
            relevance_score=analysis["relevance_score"],
            explanation=analysis["explanation"],
        ))

    ranked.sort(key=lambda x: x.relevance_score, reverse=True)

    return posts, ranked
