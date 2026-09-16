export default function HandlerMapPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-serif font-bold text-green-900 mb-8 text-center">Handler Map</h1>

      <div className="bg-white rounded-lg shadow-sm border p-8 text-center">
        <p className="text-lg text-gray-700 mb-6">A map with the locations of those that are handlers for the Schenectady Memorial Race.</p>

        <a
          href="https://maps.google.com/?q=Schenectady+NY+handler+locations"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-8 py-4 bg-green-900 text-white rounded-lg hover:bg-green-800 transition-colors text-lg font-medium"
        >
          Click here for map of handlers locations
        </a>
      </div>
    </div>
  );
}
