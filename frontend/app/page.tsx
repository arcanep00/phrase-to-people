"use client";

import { useState } from "react";
import axios from "axios";
import ResultsTable from "@/components/ResultsTable";
import PostCard from "@/components/PostCard";
import Skeleton from "@/components/Skeleton";
import { useTheme } from "@/components/ThemeProvider";
import { SearchResult } from "@/types";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

export default function Home() {
  const [phrase, setPhrase] = useState("K12 B2B Sales");
  const [result, setResult] = useState<SearchResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [exportError, setExportError] = useState("");

  const { dark, toggle } = useTheme();

  async function handleSearch() {
    if (!phrase.trim()) return;
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const res = await axios.post(`${API_BASE}/search`, { phrase });
      setResult(res.data);
    } catch {
      setError("Could not reach the backend. Make sure it's running on port 8000.");
    } finally {
      setLoading(false);
    }
  }

  async function handleExport(format: "csv" | "json") {
    setExportError("");
    try {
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
      window.URL.revokeObjectURL(url);
    } catch {
      setExportError(`Export failed. Try again.`);
    }
  }

  return (
    <main className="max-w-6xl mx-auto px-4 pt-10 pb-10">
      {/* Header row: title + dark mode toggle */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-50 mb-1">
            LinkedIn Influencer Discovery
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            Enter a phrase to find and rank school education professionals from LinkedIn posts.
          </p>
        </div>
        <button
          onClick={toggle}
          aria-label="Toggle dark mode"
          className="flex items-center gap-1.5 bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 px-4 py-2 rounded-full text-xs font-semibold shadow-sm transition-colors shrink-0 ml-4"
        >
          {dark ? (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <circle cx="12" cy="12" r="5" />
                <path strokeLinecap="round" d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
              </svg>
              Light
            </>
          ) : (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
              </svg>
              Dark
            </>
          )}
        </button>
      </div>

      <div className="flex gap-3 mb-8">
        <input
          type="text"
          value={phrase}
          onChange={(e) => setPhrase(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          placeholder="e.g. K12 B2B Sales"
          className="flex-1 border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={handleSearch}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-6 py-2.5 rounded-lg text-sm font-medium transition-colors"
        >
          {loading ? "Analyzing..." : "Search"}
        </button>
      </div>

      {error && (
        <div className="bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 rounded-lg px-4 py-3 text-sm mb-6">
          {error}
        </div>
      )}

      {loading && <Skeleton />}

      {!loading && result && (
        <>
          <section className="mb-8">
            <h2 className="text-base font-semibold text-gray-700 dark:text-gray-300 mb-3">
              {result.posts.length} posts found for &quot;{result.phrase}&quot;
            </h2>
            <div className="space-y-3">
              {result.posts.map((post) => (
                <PostCard key={post.post_id} post={post} />
              ))}
            </div>
          </section>

          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-semibold text-gray-700 dark:text-gray-300">
                {result.ranked_commenters.length} ranked commenter
                {result.ranked_commenters.length !== 1 ? "s" : ""}
              </h2>
              <div className="flex items-center gap-2">
                {exportError && (
                  <span className="text-xs text-red-500 dark:text-red-400">{exportError}</span>
                )}
                <button
                  onClick={() => handleExport("csv")}
                  className="text-xs border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 px-3 py-1.5 rounded-lg transition-colors"
                >
                  Export CSV
                </button>
                <button
                  onClick={() => handleExport("json")}
                  className="text-xs border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 px-3 py-1.5 rounded-lg transition-colors"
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
