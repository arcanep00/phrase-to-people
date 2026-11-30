from services.data_service import get_posts, get_commenters
from services.ai_service import analyze_all
from models.schemas import Post, RankedCommenter

_cache: dict[str, tuple[list[Post], list[RankedCommenter]]] = {}


async def run_pipeline(phrase: str) -> tuple[list[Post], list[RankedCommenter]]:
    cache_key = phrase.strip().lower()

    if cache_key in _cache:
        return _cache[cache_key]

    posts_raw = get_posts()
    commenters_raw = get_commenters()

    relevant_post_ids = _filter_posts(posts_raw, phrase)
    relevant_posts = [Post(**p) for p in posts_raw if p["post_id"] in relevant_post_ids]

    relevant_commenters = [
        c for c in commenters_raw
        if any(pid in relevant_post_ids for pid in c["commented_on"])
    ]

    deduped = {c["linkedin_url"]: c for c in relevant_commenters}.values()
    commenters_list = list(deduped)

    analyses = await analyze_all(commenters_list)

    ranked = []
    for c, analysis in zip(commenters_list, analyses):
        ranked.append(RankedCommenter(
            name=c["name"],
            linkedin_url=c["linkedin_url"],
            current_role=c.get("current_role"),
            organisation=c.get("organisation"),
            location=c.get("location"),
            commented_on=[pid for pid in c["commented_on"] if pid in relevant_post_ids],
            school_ecosystem_indicators=analysis["school_ecosystem_indicators"],
            relevance_score=analysis["relevance_score"],
            explanation=analysis["explanation"],
        ))

    ranked.sort(key=lambda x: x.relevance_score, reverse=True)

    _cache[cache_key] = (relevant_posts, ranked)
    return relevant_posts, ranked


def _filter_posts(posts: list[dict], phrase: str) -> set[str]:
    words = phrase.lower().split()
    matched = set()
    for p in posts:
        text = f"{p['snippet']} {p['author']}".lower()
        if any(w in text for w in words):
            matched.add(p["post_id"])
    if not matched:
        matched = {p["post_id"] for p in posts}
    return matched
