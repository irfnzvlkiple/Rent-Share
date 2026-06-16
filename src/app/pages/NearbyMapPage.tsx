import { useState } from "react";
import { MapPin, Package, Search } from "lucide-react";
import { Link } from "react-router";

type Location = {
  id: number;
  name: string;
  shortName: string;
  items: number;
  type: "hostel" | "faculty" | "facility";
  x: number;
  y: number;
  color: string;
};

const LOCATIONS: Location[] = [
  // Hostels - left/west side and bottom
  { id: 1, name: "KK1 (Kolej Kediaman 1)", shortName: "KK1", items: 14, type: "hostel", x: 8, y: 22, color: "#059669" },
  { id: 2, name: "KK2 (Kolej Kediaman 2)", shortName: "KK2", items: 9, type: "hostel", x: 8, y: 35, color: "#059669" },
  { id: 3, name: "KK3 (Kolej Kediaman 3)", shortName: "KK3", items: 18, type: "hostel", x: 8, y: 50, color: "#059669" },
  { id: 4, name: "KK4 (Kolej Kediaman 4)", shortName: "KK4", items: 11, type: "hostel", x: 8, y: 63, color: "#059669" },
  { id: 5, name: "KK5 (Kolej Kediaman 5)", shortName: "KK5", items: 7, type: "hostel", x: 8, y: 76, color: "#059669" },
  { id: 6, name: "KK6 (Kolej Kediaman 6)", shortName: "KK6", items: 5, type: "hostel", x: 22, y: 87, color: "#059669" },
  { id: 7, name: "KK7 (Kolej Kediaman 7)", shortName: "KK7", items: 12, type: "hostel", x: 38, y: 87, color: "#059669" },
  { id: 8, name: "KK8 (Kolej Kediaman 8)", shortName: "KK8", items: 8, type: "hostel", x: 54, y: 87, color: "#059669" },
  { id: 9, name: "KK9 (Kolej Kediaman 9)", shortName: "KK9", items: 6, type: "hostel", x: 70, y: 87, color: "#059669" },
  { id: 10, name: "KK10 (Kolej Kediaman 10)", shortName: "KK10", items: 4, type: "hostel", x: 86, y: 87, color: "#059669" },
  // Faculties
  { id: 11, name: "FKAAB (Civil & Built Env.)", shortName: "FKAAB", items: 8, type: "faculty", x: 28, y: 20, color: "#3B82F6" },
  { id: 12, name: "FKEE (Electrical & Electronic)", shortName: "FKEE", items: 15, type: "faculty", x: 48, y: 18, color: "#3B82F6" },
  { id: 13, name: "FKMP (Mechanical & Mfg.)", shortName: "FKMP", items: 10, type: "faculty", x: 68, y: 22, color: "#3B82F6" },
  { id: 14, name: "FSKTM (Computer Science)", shortName: "FSKTM", items: 22, type: "faculty", x: 35, y: 42, color: "#8B5CF6" },
  { id: 15, name: "FPTP (Technology Mgmt.)", shortName: "FPTP", items: 7, type: "faculty", x: 60, y: 38, color: "#8B5CF6" },
  { id: 16, name: "FPTV (Technical & Voc. Ed.)", shortName: "FPTV", items: 6, type: "faculty", x: 80, y: 42, color: "#3B82F6" },
  { id: 17, name: "FAST (Applied Sciences)", shortName: "FAST", items: 9, type: "faculty", x: 55, y: 55, color: "#3B82F6" },
  { id: 18, name: "FTK (Engineering Technology)", shortName: "FTK", items: 11, type: "faculty", x: 80, y: 58, color: "#3B82F6" },
  // Facilities
  { id: 19, name: "PTTA Library", shortName: "PTTA", items: 23, type: "facility", x: 35, y: 60, color: "#FBBF24" },
  { id: 20, name: "DTC (Main Hall)", shortName: "DTC", items: 3, type: "facility", x: 50, y: 70, color: "#F97316" },
  { id: 21, name: "Sports Complex", shortName: "Sports", items: 5, type: "facility", x: 22, y: 68, color: "#EC4899" },
  { id: 22, name: "Pusat Kesihatan (Clinic)", shortName: "Clinic", items: 0, type: "facility", x: 68, y: 68, color: "#EF4444" },
];

const TYPE_LABELS = {
  hostel: { label: "Hostels (KK)", color: "#059669", bg: "#E8F8F3" },
  faculty: { label: "Faculties", color: "#3B82F6", bg: "#EFF6FF" },
  facility: { label: "Facilities", color: "#FBBF24", bg: "#FFF8E8" },
};

export function NearbyMapPage() {
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const [filter, setFilter] = useState<"all" | "hostel" | "faculty" | "facility">("all");
  const [search, setSearch] = useState("");

  const filtered = LOCATIONS.filter((loc) => {
    const matchFilter = filter === "all" || loc.type === filter;
    const matchSearch = !search || loc.name.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const totalItems = LOCATIONS.reduce((sum, l) => sum + l.items, 0);

  return (
    <div className="min-h-screen" style={{ background: "#F9FAFB" }}>
      {/* Header */}
      <div className="py-6 px-4" style={{ background: "linear-gradient(135deg, #FBBF24, #F97316)" }}>
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl font-black text-white mb-1">🗺️ UTHM Campus Map</h1>
          <p className="text-white/80 text-sm">{totalItems} items available across campus · Parit Raja, Batu Pahat</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Map Canvas */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              {/* Map legend */}
              <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-100 flex-wrap">
                {Object.entries(TYPE_LABELS).map(([type, { label, color, bg }]) => (
                  <div key={type} className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded-full" style={{ background: color }} />
                    <span className="text-xs font-bold text-gray-600">{label}</span>
                  </div>
                ))}
                <span className="ml-auto text-xs text-gray-400 font-medium">Click a marker to see details</span>
              </div>

              {/* Campus Map SVG */}
              <div className="relative bg-gradient-to-br from-green-50 to-blue-50" style={{ height: "520px" }}>
                {/* Map background */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                  {/* Campus boundary */}
                  <path d="M5,5 L95,5 L95,95 L5,95 Z" fill="none" stroke="#D1FAE5" strokeWidth="0.5" />
                  {/* Main roads */}
                  <line x1="5" y1="50" x2="95" y2="50" stroke="#E2E8F0" strokeWidth="1.5" />
                  <line x1="20" y1="5" x2="20" y2="83" stroke="#E2E8F0" strokeWidth="1" />
                  <line x1="50" y1="5" x2="50" y2="83" stroke="#E2E8F0" strokeWidth="1" />
                  <line x1="80" y1="5" x2="80" y2="83" stroke="#E2E8F0" strokeWidth="1" />
                  <line x1="5" y1="30" x2="95" y2="30" stroke="#E2E8F0" strokeWidth="1" />
                  <line x1="5" y1="70" x2="95" y2="70" stroke="#E2E8F0" strokeWidth="1.5" />
                  {/* Ring road (oval) */}
                  <ellipse cx="50" cy="50" rx="42" ry="38" fill="none" stroke="#CBD5E1" strokeWidth="0.8" strokeDasharray="2,1" />
                  {/* Main gate */}
                  <rect x="45" y="93" width="10" height="5" fill="#059669" rx="1" opacity="0.6" />
                  <text x="50" y="97" fontSize="2" textAnchor="middle" fill="white" fontWeight="bold">MAIN GATE</text>
                  {/* Campus name */}
                  <text x="50" y="12" fontSize="3" textAnchor="middle" fill="#94A3B8" fontWeight="bold">UNIVERSITI TUN HUSSEIN ONN MALAYSIA</text>
                  <text x="50" y="16" fontSize="2" textAnchor="middle" fill="#CBD5E1">Parit Raja, Batu Pahat, Johor</text>
                  {/* Campus blocks labels */}
                  <text x="50" y="48" fontSize="1.8" textAnchor="middle" fill="#CBD5E1">Academic Core</text>
                  {/* Green areas */}
                  <ellipse cx="50" cy="50" rx="12" ry="8" fill="#DCFCE7" opacity="0.5" />
                </svg>

                {/* Location markers */}
                {LOCATIONS.map((loc) => {
                  const visible = filter === "all" || loc.type === filter;
                  if (!visible) return null;
                  const isSelected = selectedLocation?.id === loc.id;
                  return (
                    <button
                      key={loc.id}
                      onClick={() => setSelectedLocation(isSelected ? null : loc)}
                      className="absolute -translate-x-1/2 -translate-y-1/2 group z-10"
                      style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
                    >
                      <div
                        className="relative flex items-center justify-center rounded-full text-white text-[9px] font-black shadow-lg transition-all hover:scale-125"
                        style={{
                          width: isSelected ? "36px" : "28px",
                          height: isSelected ? "36px" : "28px",
                          background: loc.color,
                          border: isSelected ? "3px solid white" : "2px solid white",
                          boxShadow: isSelected ? `0 0 0 3px ${loc.color}40, 0 4px 12px rgba(0,0,0,0.2)` : "0 2px 8px rgba(0,0,0,0.15)",
                        }}
                      >
                        {loc.items > 0 ? loc.items : "·"}
                      </div>
                      {/* Tooltip */}
                      <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] font-bold px-2 py-1 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20">
                        {loc.shortName} · {loc.items} items
                        <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900" />
                      </div>
                    </button>
                  );
                })}

                {/* Selected location popup */}
                {selectedLocation && (
                  <div className="absolute bottom-4 left-4 right-4 bg-white rounded-2xl shadow-xl p-4 z-20 border border-gray-100">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-black shrink-0"
                        style={{ background: selectedLocation.color }}>
                        {selectedLocation.type === "hostel" ? "🏠" : selectedLocation.type === "faculty" ? "🏫" : "🏢"}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-black text-gray-800 text-sm">{selectedLocation.name}</h3>
                        <p className="text-xs text-gray-400 capitalize">{selectedLocation.type}</p>
                        <p className="text-sm font-bold mt-1" style={{ color: selectedLocation.color }}>
                          {selectedLocation.items} items available
                        </p>
                      </div>
                      {selectedLocation.items > 0 && (
                        <Link to="/app/browse"
                          className="px-3 py-2 rounded-xl text-xs font-bold text-white"
                          style={{ background: selectedLocation.color }}>
                          Browse →
                        </Link>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Locations List */}
          <div className="flex flex-col gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
                placeholder="Search location..."
                className="w-full h-11 pl-9 pr-4 rounded-xl bg-white border-2 border-gray-100 focus:border-[#059669] focus:outline-none text-sm transition-all" />
            </div>

            {/* Filter tabs */}
            <div className="flex gap-2 flex-wrap">
              {(["all", "hostel", "faculty", "facility"] as const).map((t) => (
                <button key={t} onClick={() => setFilter(t)}
                  className="px-3 py-1.5 rounded-xl text-xs font-bold transition-all"
                  style={{
                    background: filter === t ? "#059669" : "#F3F4F6",
                    color: filter === t ? "white" : "#6B7280",
                  }}>
                  {t === "all" ? "All" : t === "hostel" ? "🏠 Hostels" : t === "faculty" ? "🏫 Faculties" : "🏢 Facilities"}
                </button>
              ))}
            </div>

            {/* Location list */}
            <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
              {filtered.sort((a, b) => b.items - a.items).map((loc) => (
                <button key={loc.id} onClick={() => setSelectedLocation(selectedLocation?.id === loc.id ? null : loc)}
                  className="w-full bg-white rounded-2xl p-3 shadow-sm border-2 hover:shadow-md transition-all text-left"
                  style={{ borderColor: selectedLocation?.id === loc.id ? loc.color : "#F3F4F6" }}>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center text-base shrink-0"
                      style={{ background: `${loc.color}15` }}>
                      {loc.type === "hostel" ? "🏠" : loc.type === "faculty" ? "🏫" : "🏢"}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-gray-800 text-xs truncate">{loc.name}</h4>
                      <div className="flex items-center gap-1 mt-0.5">
                        <Package className="w-3 h-3" style={{ color: loc.color }} />
                        <span className="text-xs font-bold" style={{ color: loc.color }}>{loc.items} items</span>
                      </div>
                    </div>
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-black shrink-0"
                      style={{ background: loc.color }}>
                      {loc.items}
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <div className="p-4 rounded-2xl text-sm" style={{ background: "linear-gradient(135deg, #EFF6FF, #E8F8F3)" }}>
              <p className="font-bold text-gray-700 mb-1">💡 Quick Tip</p>
              <p className="text-xs text-gray-500">Click any marker on the map or a location in the list to see details. Green = most items!</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
