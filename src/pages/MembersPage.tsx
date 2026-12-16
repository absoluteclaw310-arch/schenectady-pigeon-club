export default function MembersPage() {
  const officers = [
    { role: "President", name: "Nick Verdicchio", loft: "Button Hill Loft", phone: "518-365-2591" },
    { role: "Secretary", name: "Shokri Enbawe", loft: "Sho-Time Loft", phone: "518-478-5968" },
    { role: "Vice President/Liberator", name: "Jason Dessingue", loft: null, phone: "518-858-3606" },
    { role: "Treasurer", name: "Vacant", loft: null, phone: null },
  ];

  const members = [
    { name: "Ron Warbach", loft: null, phone: "518-530-2859" },
    { name: "Frank Oringer", loft: null, phone: "845-821-3067" },
    { name: "Mark Bajor", loft: null, phone: "646-522-5019" },
    { name: "Tom LaDuke", loft: null, phone: "518-496-7425" },
    { name: "Bernie Gutowski", loft: "Hardluck Loft", phone: "518-842-7844" },
    { name: "Lori Gutowski", loft: "Hardluck Loft", phone: null },
    { name: "Walter Sidga", loft: "Ewa Loft", phone: "518-391-8537" },
    { name: "Steve Mulino", loft: "S & J Mulino", phone: "518-235-1298" },
    { name: "Chester Skalski", loft: "Chester Love Loft", phone: "518-842-0637" },
    { name: "Nabi Syed", loft: "Kinetic Lofts", phone: "518-330-4233" },
    { name: "Sarah Muscato", loft: "Wings Of Peace", phone: "518-776-0771" },
    { name: "Ed and Son", loft: null, phone: null },
    { name: "Max Karker", loft: "The Max", phone: null },
    { name: "Sammy", loft: "Fancy Birds", phone: null },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-serif font-bold text-green-900 mb-8 text-center">Members</h1>

      <div className="bg-white rounded-lg shadow-sm border p-8 mb-8">
        <h2 className="text-xl font-bold text-green-900 mb-4 border-b pb-2">Club Officers</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {officers.map((officer) => (
            <div key={officer.name} className="border rounded p-4 bg-gray-50">
              <div className="font-bold text-green-900">{officer.role}</div>
              <div className="text-lg">{officer.name}</div>
              {officer.loft && <div className="text-sm text-gray-600">{officer.loft}</div>}
              <div className="text-sm font-medium mt-1">{officer.phone}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border p-8">
        <h2 className="text-xl font-bold text-green-900 mb-4 border-b pb-2">General Members</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {members.map((member) => (
            <div key={member.name} className="border rounded p-4">
              <div className="font-bold">{member.name}</div>
              {member.loft && <div className="text-sm text-gray-600">{member.loft}</div>}
              <div className="text-sm font-medium mt-1">{member.phone}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
