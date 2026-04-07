import { useState } from "react";

export default function App() {
  const [log, setLog] = useState("");
  const [result, setResult] = useState<any>(null);
  const [analytics, setAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const analyzeLog = async () => {
    if (!log.trim()) return;
    setLoading(true);
    setResult(null);

    const res = await fetch("http://localhost:3000/logs/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ log }),
    });

    const data = await res.json();
    setResult(data);
    setLoading(false);
  };

  const fetchAnalytics = async () => {
    const res = await fetch("http://localhost:3000/logs/analytics");
    const data = await res.json();
    setAnalytics(data);
  };

  const clearAll = () => {
    setLog("");
    setResult(null);
    setAnalytics(null);
  };

  const severityConfig: Record<
    string,
    { bg: string; text: string; dot: string }
  > = {
    high: { bg: "bg-red-100", text: "text-red-800", dot: "bg-red-500" },
    medium: {
      bg: "bg-yellow-100",
      text: "text-yellow-800",
      dot: "bg-yellow-500",
    },
    low: { bg: "bg-green-100", text: "text-green-800", dot: "bg-green-500" },
  };

  const maxErrCount = analytics
    ? Math.max(...analytics.errorTypeDistribution.map((e: any) => e.count))
    : 1;

  const maxSevCount = analytics
    ? Math.max(...analytics.severityDistribution.map((s: any) => s.count))
    : 1;

  const sevColors: Record<string, string> = {
    high: "bg-red-500",
    medium: "bg-yellow-400",
    low: "bg-green-500",
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-7">
          <div className="w-9 h-9 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
            <svg
              className="w-5 h-5 text-blue-600"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
            >
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-semibold text-gray-900 leading-tight">
              AI Log Intelligence
            </h1>
            <p className="text-sm text-gray-500">
              Detect errors, severity, and fixes from your logs
            </p>
          </div>
        </div>

        {/* Input Card */}
        <div className="bg-white border border-gray-200 rounded-xl p-5 mb-4">
          <p className="text-xs font-medium uppercase tracking-widest text-gray-400 mb-3">
            Log input
          </p>
          <textarea
            className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 font-mono text-sm text-gray-800 resize-y min-h-[120px] focus:outline-none focus:border-blue-400 transition-colors placeholder-gray-400"
            placeholder={
              "Paste your logs here...\n\ne.g. ERROR 2024-01-15 NullPointerException at line 42..."
            }
            value={log}
            onChange={(e) => setLog(e.target.value)}
          />
          <div className="flex gap-2 mt-3">
            <button
              onClick={analyzeLog}
              disabled={loading || !log.trim()}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-50 text-blue-700 border border-blue-200 text-sm font-medium hover:bg-blue-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <svg
                  className="w-4 h-4 animate-spin text-blue-500"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v8H4z"
                  />
                </svg>
              ) : (
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  viewBox="0 0 24 24"
                >
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              )}
              {loading ? "Analyzing..." : "Analyze"}
            </button>

            <button
              onClick={fetchAnalytics}
              className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                viewBox="0 0 24 24"
              >
                <line x1="18" y1="20" x2="18" y2="10" />
                <line x1="12" y1="20" x2="12" y2="4" />
                <line x1="6" y1="20" x2="6" y2="14" />
              </svg>
              Analytics
            </button>

            <button
              onClick={clearAll}
              className="ml-auto px-4 py-2 rounded-lg border border-gray-200 text-sm text-gray-400 hover:bg-gray-50 hover:text-gray-600 transition-colors"
            >
              Clear
            </button>
          </div>
        </div>

        {/* Result Card */}
        {result && (
          <div className="bg-white border border-gray-200 rounded-xl p-5 mb-4 animate-fadeIn">
            <p className="text-xs font-medium uppercase tracking-widest text-gray-400 mb-4">
              Analysis result
            </p>

            {/* Metric grid */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-gray-50 rounded-lg px-4 py-3">
                <p className="text-xs text-gray-500 mb-1">Error type</p>
                <p className="text-sm font-semibold text-gray-900">
                  {result.errorType}
                </p>
              </div>
              <div className="bg-gray-50 rounded-lg px-4 py-3">
                <p className="text-xs text-gray-500 mb-1">Severity</p>
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full mt-0.5 ${severityConfig[result.severity]?.bg} ${severityConfig[result.severity]?.text}`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${severityConfig[result.severity]?.dot}`}
                  />
                  {result.severity}
                </span>
              </div>
            </div>

            <div className="divide-y divide-gray-100">
              <div className="flex gap-3 py-2.5 text-sm">
                <span className="text-gray-400 w-28 flex-shrink-0">
                  Root cause
                </span>
                <span className="text-gray-800">{result.rootCause}</span>
              </div>
              <div className="flex gap-3 py-2.5 text-sm">
                <span className="text-gray-400 w-28 flex-shrink-0">
                  Suggestion
                </span>
                <span className="text-gray-800">{result.suggestion}</span>
              </div>
              <div className="flex gap-3 py-2.5 text-sm">
                <span className="text-gray-400 w-28 flex-shrink-0">
                  Occurrences
                </span>
                <span className="font-semibold text-gray-900">
                  {result.occurrences} times in log window
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Analytics Card */}
        {analytics && (
          <div className="bg-white border border-gray-200 rounded-xl p-5 animate-fadeIn">
            <p className="text-xs font-medium uppercase tracking-widest text-gray-400 mb-4">
              Analytics overview
            </p>

            {/* Summary stats */}
            <div className="grid grid-cols-3 gap-3 mb-5">
              <div className="bg-gray-50 rounded-lg px-4 py-3">
                <p className="text-xs text-gray-500 mb-1">Total logs</p>
                <p className="text-xl font-semibold text-gray-900">
                  {analytics.totalLogs.toLocaleString()}
                </p>
              </div>
              <div className="bg-gray-50 rounded-lg px-4 py-3">
                <p className="text-xs text-gray-500 mb-1">Error types</p>
                <p className="text-xl font-semibold text-gray-900">
                  {analytics.errorTypeDistribution.length}
                </p>
              </div>
              <div className="bg-gray-50 rounded-lg px-4 py-3">
                <p className="text-xs text-gray-500 mb-1">High severity</p>
                <p className="text-xl font-semibold text-red-700">
                  {analytics.severityDistribution.find(
                    (s: any) => s.severity === "high",
                  )?.count ?? 0}
                </p>
              </div>
            </div>

            {/* Error distribution bars */}
            <p className="text-sm font-medium text-gray-500 mb-3">
              Error distribution
            </p>
            <div className="space-y-2.5 mb-5">
              {analytics.errorTypeDistribution.map((e: any, i: number) => (
                <div key={i} className="flex items-center gap-3 text-sm">
                  <span className="text-gray-500 w-36 truncate">{e.type}</span>
                  <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-400 rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.round((e.count / maxErrCount) * 100)}%`,
                      }}
                    />
                  </div>
                  <span className="font-semibold text-gray-800 w-8 text-right">
                    {e.count}
                  </span>
                </div>
              ))}
            </div>

            {/* Divider */}
            <div className="border-t border-gray-100 my-4" />

            {/* Severity bars */}
            <p className="text-sm font-medium text-gray-500 mb-3">
              Severity breakdown
            </p>
            <div className="space-y-2.5">
              {analytics.severityDistribution.map((s: any, i: number) => (
                <div key={i} className="flex items-center gap-3 text-sm">
                  <span className="text-gray-500 w-36 capitalize">
                    {s.severity}
                  </span>
                  <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${sevColors[s.severity] ?? "bg-gray-400"}`}
                      style={{
                        width: `${Math.round((s.count / maxSevCount) * 100)}%`,
                      }}
                    />
                  </div>
                  <span className="font-semibold text-gray-800 w-8 text-right">
                    {s.count}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
