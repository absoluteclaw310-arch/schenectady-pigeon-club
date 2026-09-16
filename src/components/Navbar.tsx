export default function Navbar() {
  const navLinks = [
    { href: "#/", label: "Home" },
    { href: "#/race-results", label: "Race Results" },
    { href: "#/members", label: "Members" },
    { href: "#/special-races", label: "Special Races" },
    { href: "#/race-schedule", label: "Race Schedule" },
    { href: "#/handler-map", label: "Handler Map" },
    { href: "#/found-a-lost-pigeon", label: "Found a Lost Pigeon?" },
    { href: "#/check-this-out", label: "Check This Out" },
    { href: "#/links", label: "Links" },
  ];

  return (
    <header className="bg-green-900 text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-3">
        <div className="flex flex-col items-center gap-2">
          <div className="text-center">
            <h1 className="text-xl md:text-2xl font-bold tracking-wide">Schenectady Homing Pigeon Club</h1>
            <p className="text-xs md:text-sm text-white/80 mt-0.5">Founded in 1958 — International Federation</p>
          </div>
          <nav className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="px-2 py-1 rounded hover:bg-white/20 transition-colors">{link.label}</a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
