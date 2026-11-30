export type Post = {
  post_id: string;
  url: string;
  author: string;
  date: string;
  snippet: string;
};

export type RankedCommenter = {
  name: string;
  linkedin_url: string;
  current_role: string | null;
  organisation: string | null;
  location: string | null;
  commented_on: string[];
  school_ecosystem_indicators: string[];
  relevance_score: number;
  explanation: string;
};

export type SearchResult = {
  phrase: string;
  posts: Post[];
  ranked_commenters: RankedCommenter[];
};
