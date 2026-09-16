export default function RaceSchedulePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-serif font-bold text-green-900 mb-8 text-center">Race Schedule</h1>

      <div className="bg-white rounded-lg shadow-sm border p-8 space-y-8">
        <div className="text-center p-6 bg-gray-50 rounded-lg border">
          <p className="text-gray-700 mb-4">Your browser does not support viewing this document. Click to download the document.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <a
            href="/schedules/old_bird_schedule_2026.pdf"
            className="block p-6 bg-green-900 text-white rounded-lg hover:bg-green-800 transition-colors text-center"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="text-xl font-bold">Old Bird Printer Friendly Version</div>
            <div className="text-sm mt-2 opacity-90">PDF — 387 kb</div>
            <div className="mt-3 text-sm underline">Download File</div>
          </a>

          <a
            href="/schedules/young_bird_schedule_2026.pdf"
            className="block p-6 bg-green-900 text-white rounded-lg hover:bg-green-800 transition-colors text-center"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="text-xl font-bold">Young Bird Printer Friendly Version</div>
            <div className="text-sm mt-2 opacity-90">PDF — 1115 kb</div>
            <div className="mt-3 text-sm underline">Download File</div>
          </a>
        </div>
      </div>
    </div>
  );
}
