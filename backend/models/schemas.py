from pydantic import BaseModel
from typing import Optional


class Post(BaseModel):
    post_id: str
    url: str
    author: str
    date: str
    snippet: str


class Commenter(BaseModel):
    name: str
    linkedin_url: str
    current_role: Optional[str] = None
    organisation: Optional[str] = None
    location: Optional[str] = None
    commented_on: list[str]


class RankedCommenter(BaseModel):
    name: str
    linkedin_url: str
    current_role: Optional[str] = None
    organisation: Optional[str] = None
    location: Optional[str] = None
    commented_on: list[str]
    school_ecosystem_indicators: list[str]
    relevance_score: float
    explanation: str


class SearchRequest(BaseModel):
    phrase: str


class SearchResponse(BaseModel):
    phrase: str
    posts: list[Post]
    ranked_commenters: list[RankedCommenter]
