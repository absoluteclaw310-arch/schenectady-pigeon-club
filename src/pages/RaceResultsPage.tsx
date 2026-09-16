import { useState, useEffect } from "react";

interface RaceFile {
  filename: string;
  url: string;
  title: string;
  location: string;
  size: number;
}

interface YearData {
  oldBirds: RaceFile[];
  youngBirds: RaceFile[];
  combine: RaceFile[];
  special: RaceFile[];
}

interface RaceResultsData {
  [year: string]: YearData;
}

const YEARS = ["2026", "2025", "2024", "2023", "2022", "2021", "2020", "2019", "2018"];

const CATEGORIES: { key: keyof YearData; label: string }[] = [
  { key: "oldBirds", label: "Old Birds" },
  { key: "youngBirds", label: "Young Birds" },
  { key: "combine", label: "Combine Results" },
  { key: "special", label: "Special Races (Derby/Auction/Kit)" },
];

function formatBytes(bytes: number): string {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(1) + " MB";
}

export default function RaceResultsPage() {
  const [data, setData] = useState<RaceResultsData | null>(null);
  const [selectedYear, setSelectedYear] = useState("2026");
  const [selectedCategory, setSelectedCategory] = useState<keyof YearData>("oldBirds");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/race-files/race-results.json")
      .then((res) => res.json())
      .then((json: RaceResultsData) => {
        setData(json);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const currentFiles = data?.[selectedYear]?.[selectedCategory] || [];

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-serif font-bold text-green-900 mb-2 text-center">Race Results</h1>
      <p className="text-center text-gray-600 mb-8">Complete archive from 2018 to present</p>

      {/* Year Selector */}
      <div className="flex flex-wrap justify-center gap-2 mb-6">
        {YEARS.map((year) => (
          <button
            key={year}
            onClick={() => setSelectedYear(year)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedYear === year
                ? "bg-green-900 text-white"
                : "bg-white border hover:bg-gray-50 text-gray-700"
            }`}
          >
            {year}
          </button>
        ))}
      </div>

      {/* Category Selector */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.key}
            onClick={() => setSelectedCategory(cat.key)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedCategory === cat.key
                ? "bg-green-700 text-white"
                : "bg-white border hover:bg-gray-50 text-gray-700"
            }`}
          >
            {cat.label}
            {data?.[selectedYear]?.[cat.key]?.length
              ? ` (${data[selectedYear][cat.key].length})`
              : ""}
          </button>
        ))}
      </div>

      {/* Results Grid */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        {loading ? (
          <div className="text-center py-12 text-gray-500">Loading race results...</div>
        ) : currentFiles.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
            {currentFiles.map((race) => (
              <a
                key={race.filename}
                href={race.url}
                className="flex items-center gap-3 p-3 border rounded hover:bg-gray-50 transition-colors group"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="w-10 h-10 flex items-center justify-center bg-gray-100 rounded text-lg group-hover:bg-green-100 transition-colors">
                  {race.filename.endsWith(".pdf") ? "📄" : "📝"}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm truncate">{race.title}</div>
                  <div className="text-xs text-gray-500 flex items-center gap-1">
                    <span>{race.location}</span>
                    <span>•</span>
                    <span>{formatBytes(race.size)}</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-gray-500">
            <p className="text-lg mb-2">No results in this category for {selectedYear}</p>
            <p className="text-sm">Try selecting a different year or category</p>
          </div>
        )}
      </div>

      {/* Upload Info */}
      <div className="mt-8 p-6 bg-green-50 rounded-lg border border-green-200">
        <h3 className="font-bold text-green-900 mb-2">📤 Admin: Upload New Race Results</h3>
        <p className="text-sm text-green-800 mb-3">
          Club officers can add new race result files (.pdf or .txt) to the{" "}
          <code className="bg-white px-1 rounded">public/race-files/</code> folder.
        </p>
        <ol className="text-sm text-green-800 list-decimal list-inside space-y-1">
          <li>Go to the GitHub repository</li>
          <li>Navigate to <code>public/race-files/</code></li>
          <li>Upload your .pdf or .txt file</li>
          <li>The site will automatically include it within minutes</li>
        </ol>
      </div>
    </div>
  );
}
