export default function SpecialRacesPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-serif font-bold text-green-900 mb-8 text-center">Special Races</h1>

      <div className="bg-white rounded-lg shadow-sm border p-8 space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-green-900 mb-2">Schenectady Aces Wild Race</h2>
          <p className="text-gray-600">Our annual special race event</p>
        </div>

        <div className="text-center p-6 bg-gray-50 rounded-lg border">
          <p className="text-gray-700 mb-4">Your browser does not support viewing this document. Click to download the document.</p>
        </div>

        <a
          href="/races/special/aces_wild_2025.pdf"
          className="block p-6 bg-green-900 text-white rounded-lg hover:bg-green-800 transition-colors text-center"
          target="_blank"
          rel="noopener noreferrer"
        >
          <div className="text-xl font-bold">2025 ACES WILD</div>
          <div className="text-sm mt-2 opacity-90">PDF — 188 kb</div>
          <div className="mt-3 text-sm underline">Download File</div>
        </a>
      </div>
    </div>
  );
}
