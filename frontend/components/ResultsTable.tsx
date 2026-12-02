import { RankedCommenter } from "@/types";

function ScoreBar({ score }: { score: number }) {
  const pct = Math.round(score * 100);
  const color =
    score >= 0.8 ? "bg-green-500" : score >= 0.5 ? "bg-yellow-400" : "bg-red-400";

  return (
    <div className="flex items-center gap-2 min-w-[80px]">
      <div className="flex-1 h-1.5 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${pct}%` }} />
      </div>
      <span
        className={`text-xs font-semibold w-8 text-right ${
          score >= 0.8
            ? "text-green-600 dark:text-green-400"
            : score >= 0.5
            ? "text-yellow-600 dark:text-yellow-400"
            : "text-red-500 dark:text-red-400"
        }`}
      >
        {pct}%
      </span>
    </div>
  );
}

export default function ResultsTable({ commenters }: { commenters: RankedCommenter[] }) {
  if (commenters.length === 0) {
    return (
      <div className="text-center py-12 text-gray-400 dark:text-gray-500 text-sm border border-gray-200 dark:border-gray-700 rounded-lg">
        No commenters found.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
      <table className="w-full text-sm">
        <thead className="bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
          <tr>
            <th className="text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400">Name</th>
            <th className="text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400">Role & Org</th>
            <th className="text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400">Location</th>
            <th className="text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400">Indicators</th>
            <th className="text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400">Score</th>
            <th className="text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400">Why</th>
          </tr>
        </thead>
        <tbody>
          {commenters.map((c, i) => (
            <tr
              key={i}
              className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/60 transition-colors"
            >
              <td className="px-4 py-3">
                <a
                  href={c.linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-blue-600 dark:text-blue-400 hover:underline"
                >
                  {c.name}
                </a>
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
                  {c.commented_on.length} post{c.commented_on.length > 1 ? "s" : ""}
                </p>
              </td>
              <td className="px-4 py-3">
                <p className="text-gray-800 dark:text-gray-200">{c.current_role || "—"}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{c.organisation || "—"}</p>
              </td>
              <td className="px-4 py-3 text-gray-600 dark:text-gray-400 whitespace-nowrap">
                {c.location || "—"}
              </td>
              <td className="px-4 py-3">
                <div className="flex flex-wrap gap-1">
                  {c.school_ecosystem_indicators.map((tag, j) => (
                    <span
                      key={j}
                      className="bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-xs px-2 py-0.5 rounded-full whitespace-nowrap"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </td>
              <td className="px-4 py-3">
                <ScoreBar score={c.relevance_score} />
              </td>
              <td className="px-4 py-3 text-gray-600 dark:text-gray-400 max-w-xs text-xs leading-relaxed">
                {c.explanation}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
