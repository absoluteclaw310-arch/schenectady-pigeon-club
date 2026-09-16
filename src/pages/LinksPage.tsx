export default function LinksPage() {
  const categories = [
    { title: "International Federation", links: [{ name: "International Federation", url: "http://www.ifpigeon.com/" }] },
    { title: "Organizations", links: [
      { name: "American Racing Pigeon Union", url: "http://www.pigeon.org/index.html" },
      { name: "Northern Catskill Club", url: "http://racingpigeonsnewyork.com/" },
      { name: "Sullivan County Racing Pigeon Club", url: "http://svnracingpigeonclub.com/" },
      { name: "Nanez Family Loft", url: "http://nanezfamilylofts.com/" },
      { name: "KJ Racing Pigeons", url: "http://www.kjracingpigeons.com/" },
      { name: "National Pigeon Association", url: "http://www.npausa.com/" },
      { name: "David Stephenson", url: "http://www.davidstephenson.com/" },
      { name: "Kastle Loft", url: "http://www.kastleloft.com/2011/01/flash-of-the-wing/" },
    ]},
    { title: "Supplies", links: [
      { name: "Foys Pigeon Supplies", url: "http://www.foyspigeonsupplies.com/" },
      { name: "Siegel Pigeons", url: "http://www.siegelpigeons.com/" },
    ]},
    { title: "Forums \u0026 Auctions", links: [
      { name: "Pigeon Racing Forum", url: "http://www.pigeonracingforum.com/" },
      { name: "Pigeon Auction", url: "http://www.pigeonauction.com/" },
      { name: "IPIGEON", url: "http://www.ipigeon.com/" },
      { name: "PIPA", url: "http://www.pipa.be/" },
    ]},
    { title: "Other", links: [{ name: "Gray Fox and Harms Loft", url: "http://www.grayfoxharms.com/" }] },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-serif font-bold text-green-900 mb-4 text-center">Links</h1>
      <p className="text-center text-gray-600 mb-8">The following is a list of useful links that lead you anywhere from pigeon supply companies, to forum communities.</p>

      <div className="space-y-6">
        {categories.map((cat) => (
          <div key={cat.title} className="bg-white rounded-lg shadow-sm border p-6">
            <h2 className="text-lg font-bold text-green-900 mb-3 border-b pb-2">{cat.title}</h2>
            <div className="grid md:grid-cols-2 gap-2">
              {cat.links.map((link) => (
                <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="text-green-900 hover:underline p-2 rounded hover:bg-gray-50 transition-colors">{link.name}</a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
