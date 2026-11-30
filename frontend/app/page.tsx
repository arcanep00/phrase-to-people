"use client";

import { useState } from "react";
import axios from "axios";
import ResultsTable from "@/components/ResultsTable";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

type Post = {
  post_id: string;
  url: string;
  author: string;
  date: string;
  snippet: string;
};

type RankedCommenter = {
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

type SearchResult = {
  phrase: string;
  posts: Post[];
  ranked_commenters: RankedCommenter[];
};

export default function Home() {
  const [phrase, setPhrase] = useState("K12 B2B Sales");
  const [result, setResult] = useState<SearchResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSearch() {
    if (!phrase.trim()) return;
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const res = await axios.post(`${API_BASE}/search`, { phrase });
      setResult(res.data);
    } catch {
      setError("Something went wrong. Make sure the backend is running.");
    } finally {
      setLoading(false);
    }
  }

  async function handleExport(format: "csv" | "json") {
    const res = await axios.post(
      `${API_BASE}/export/${format}`,
      { phrase },
      { responseType: "blob" }
    );
    const url = window.URL.createObjectURL(new Blob([res.data]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `influencers.${format}`);
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-1">
          LinkedIn Influencer Discovery
        </h1>
        <p className="text-gray-500 text-sm">
          Enter a phrase to find and rank school education professionals from LinkedIn posts.
        </p>
      </div>

      <div className="flex gap-3 mb-8">
        <input
          type="text"
          value={phrase}
          onChange={(e) => setPhrase(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          placeholder="e.g. K12 B2B Sales"
          className="flex-1 border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={handleSearch}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-6 py-2.5 rounded-lg text-sm font-medium transition-colors"
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-sm mb-6">
          {error}
        </div>
      )}

      {result && (
        <>
          <section className="mb-8">
            <h2 className="text-lg font-semibold mb-3">
              Posts found for &quot;{result.phrase}&quot;
            </h2>
            <div className="space-y-3">
              {result.posts.map((post) => (
                <div
                  key={post.post_id}
                  className="bg-white border border-gray-200 rounded-lg px-4 py-3"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-medium text-gray-800">{post.author}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{post.date}</p>
                      <p className="text-sm text-gray-600 mt-1">{post.snippet}</p>
                    </div>
                    <a
                      href={post.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-blue-600 hover:underline whitespace-nowrap"
                    >
                      View post →
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-semibold">
                Ranked Commenters ({result.ranked_commenters.length})
              </h2>
              <div className="flex gap-2">
                <button
                  onClick={() => handleExport("csv")}
                  className="text-xs border border-gray-300 hover:bg-gray-50 px-3 py-1.5 rounded-lg transition-colors"
                >
                  Export CSV
                </button>
                <button
                  onClick={() => handleExport("json")}
                  className="text-xs border border-gray-300 hover:bg-gray-50 px-3 py-1.5 rounded-lg transition-colors"
                >
                  Export JSON
                </button>
              </div>
            </div>
            <ResultsTable commenters={result.ranked_commenters} />
          </section>
        </>
      )}
    </main>
  );
}
