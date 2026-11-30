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

export default function ResultsTable({ commenters }: { commenters: RankedCommenter[] }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200">
      <table className="w-full text-sm">
        <thead className="bg-gray-50 border-b border-gray-200">
          <tr>
            <th className="text-left px-4 py-3 font-medium text-gray-600">Name</th>
            <th className="text-left px-4 py-3 font-medium text-gray-600">Role & Org</th>
            <th className="text-left px-4 py-3 font-medium text-gray-600">Location</th>
            <th className="text-left px-4 py-3 font-medium text-gray-600">Indicators</th>
            <th className="text-left px-4 py-3 font-medium text-gray-600">Score</th>
            <th className="text-left px-4 py-3 font-medium text-gray-600">Why</th>
          </tr>
        </thead>
        <tbody>
          {commenters.map((c, i) => (
            <tr key={i} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
              <td className="px-4 py-3">
                <a
                  href={c.linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-blue-600 hover:underline"
                >
                  {c.name}
                </a>
                <p className="text-xs text-gray-400 mt-0.5">
                  {c.commented_on.length} post{c.commented_on.length > 1 ? "s" : ""}
                </p>
              </td>
              <td className="px-4 py-3">
                <p className="text-gray-800">{c.current_role || "—"}</p>
                <p className="text-xs text-gray-500">{c.organisation || "—"}</p>
              </td>
              <td className="px-4 py-3 text-gray-600">{c.location || "—"}</td>
              <td className="px-4 py-3">
                <div className="flex flex-wrap gap-1">
                  {c.school_ecosystem_indicators.map((tag, j) => (
                    <span
                      key={j}
                      className="bg-blue-50 text-blue-700 text-xs px-2 py-0.5 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </td>
              <td className="px-4 py-3">
                <span
                  className={`font-semibold ${
                    c.relevance_score >= 0.8
                      ? "text-green-600"
                      : c.relevance_score >= 0.5
                      ? "text-yellow-600"
                      : "text-red-500"
                  }`}
                >
                  {(c.relevance_score * 100).toFixed(0)}%
                </span>
              </td>
              <td className="px-4 py-3 text-gray-600 max-w-xs">{c.explanation}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
