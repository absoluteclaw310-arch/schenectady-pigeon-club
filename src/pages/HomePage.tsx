export default function HomePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-white rounded-lg shadow-sm border p-8 md:p-12">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-green-900 mb-3">Schenectady Homing Pigeon Club</h1>
          <p className="text-lg text-gray-600">Founded in 1958 — International Federation Pigeon Racing Club</p>
        </div>

        <div className="space-y-6 text-gray-700 leading-relaxed">
          <p>This is the website for the Schenectady Homing Pigeon Club which is a non for profit organization, that was originally founded in 1958. We use this site for general announcements and for race schedules and results. Over the years while other clubs have ceased to exist the Schenectady Homing Pigeon Club which is an International Federation pigeon club has endured. Here in Upstate New York we race Homing Pigeons. Pigeon racing is the sport of releasing specially trained racing pigeons, which then return to their homes over a carefully measured distance.</p>

          <p>If youd like some more information on the local racing pigeon club, or if you are in the market for homing pigeons please feel free to contact us and we can refer you to our club members who may have racing pigeons for sale. Race fees are set prior to each season and are determined by how many flyers we have and how many races we schedule. We accept all Benzing models of clocks, with SmartHub 5. As a club we can assist you in finding all the things you will need to be a successful flier.</p>
        </div>

        <div className="mt-10 grid md:grid-cols-3 gap-4">
          <a href="#/race-results" className="block p-6 bg-green-900 text-white rounded-lg hover:bg-green-800 transition-colors text-center">
            <div className="text-xl font-bold">Race Results</div>
            <div className="text-sm mt-1 opacity-90">View current and archived results</div>
          </a>
          <a href="#/race-schedule" className="block p-6 bg-green-900 text-white rounded-lg hover:bg-green-800 transition-colors text-center">
            <div className="text-xl font-bold">Race Schedule</div>
            <div className="text-sm mt-1 opacity-90">Old Bird and Young Bird schedules</div>
          </a>
          <a href="#/members" className="block p-6 bg-green-900 text-white rounded-lg hover:bg-green-800 transition-colors text-center">
            <div className="text-xl font-bold">Members</div>
            <div className="text-sm mt-1 opacity-90">Club officers and contacts</div>
          </a>
        </div>
      </div>
    </div>
  );
}
