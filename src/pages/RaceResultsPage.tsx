export default function RaceResultsPage() {
  const oldBirds2026 = [
    { name: "Dundee NY OB 26", file: "/races/2026/dundee_ny_ob_26.pdf" },
    { name: "Dansville NY OB 26", file: "/races/2026/dansville_ny_ob_26.pdf" },
    { name: "UTK SCH Combine Old Birds 26", file: "/races/2026/utk_sch_combine_ob_26.txt" },
    { name: "Westfield NY OB 1 26", file: "/races/2026/westfield_ny_ob1_26.pdf" },
    { name: "Westfield Old 26 Combine", file: "/races/2026/westfield_old_26_combine.txt" },
    { name: "Ashtabula Ohio OB (Release A) May 25 2026", file: "/races/2026/ashtabula_ob_may25_26.pdf" },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-serif font-bold text-green-900 mb-8 text-center">Race Results</h1>

      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h2 className="text-xl font-bold text-green-900 mb-4 border-b pb-2">2026 Old Birds</h2>
        <div className="grid md:grid-cols-2 gap-3">
          {oldBirds2026.map((race) => (
            <a
              key={race.name}
              href={race.file}
              className="flex items-center gap-3 p-3 border rounded hover:bg-gray-50 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded text-sm">📄</div>
              <div className="flex-1 min-w-0">
                <div className="font-medium truncate">{race.name}</div>
                <div className="text-xs text-gray-500">Download Result</div>
              </div>
            </a>
          ))}
        </div>
      </div>

      <div className="mt-8 p-6 bg-gray-50 rounded-lg border text-center">
        <p className="text-gray-600">Past results from 2018–2025 are being migrated. Contact the club secretary for archived race sheets.</p>
      </div>
    </div>
  );
}
