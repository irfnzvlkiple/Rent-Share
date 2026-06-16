import { useState, useMemo } from "react";
import { Link } from "react-router";
import { MapPin, Star, SlidersHorizontal, Search, X } from "lucide-react";

const ALL_ITEMS = [
  { id: 1, name: "Engineering Calculator (Casio FX-991ES)", price: 5, location: "KK3", image: "https://images.unsplash.com/photo-1574607383077-47ddc2dc51c4?w=400&h=300&fit=crop&auto=format", owner: "Ahmad", rating: 4.8, category: "electronics", emoji: "🔢" },
  { id: 2, name: "Data Structures & Algorithms Textbook (7th Ed.)", price: 3, location: "FSKTM Faculty", image: "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?w=400&h=300&fit=crop&auto=format", owner: "Sarah", rating: 5.0, category: "books", emoji: "📚" },
  { id: 3, name: "Laptop Stand (Aluminium Adjustable)", price: 4, location: "KK5", image: "https://images.unsplash.com/photo-1625297671662-f073f2a91528?w=400&h=300&fit=crop&auto=format", owner: "Wei Ming", rating: 4.9, category: "tools", emoji: "💻" },
  { id: 4, name: "Portable Power Bank 20000mAh", price: 6, location: "PTTA Library", image: "https://images.unsplash.com/photo-1566554738544-d962991c3fee?w=400&h=300&fit=crop&auto=format", owner: "Siti", rating: 4.7, category: "electronics", emoji: "🔋" },
  { id: 5, name: "Wireless Mouse & Keyboard Set (Logitech)", price: 3, location: "KK2", image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400&h=300&fit=crop&auto=format", owner: "Kumar", rating: 4.6, category: "electronics", emoji: "🖱️" },
  { id: 6, name: "Physics Lab Manual (Complete Set)", price: 2, location: "FAST Faculty", image: "https://images.unsplash.com/photo-1630343710506-89f8b9f21d31?w=400&h=300&fit=crop&auto=format", owner: "Lisa", rating: 4.8, category: "books", emoji: "🔬" },
  { id: 7, name: "Arduino Starter Kit (UNO + Sensors)", price: 8, location: "FKEE Building", image: "https://images.unsplash.com/photo-1709880945165-d2208c6ad2ec?w=400&h=300&fit=crop&auto=format", owner: "Zack", rating: 4.9, category: "tools", emoji: "⚡" },
  { id: 8, name: "Programming Algorithms Books Set", price: 4, location: "KK1", image: "https://images.unsplash.com/photo-1553729784-e91953dec042?w=400&h=300&fit=crop&auto=format", owner: "Mei Ling", rating: 4.7, category: "books", emoji: "💾" },
  { id: 9, name: "USB-C Laptop Charger 65W", price: 3, location: "KK4", image: "https://images.unsplash.com/photo-1648201637025-1c77b9be3013?w=400&h=300&fit=crop&auto=format", owner: "Fatimah", rating: 4.5, category: "electronics", emoji: "🔌" },
  { id: 10, name: "AutoCAD Reference Book (Civil Eng.)", price: 4, location: "FKAAB Building", image: "https://images.unsplash.com/photo-1758270704763-22072a90d3b6?w=400&h=300&fit=crop&auto=format", owner: "Haziq", rating: 4.6, category: "books", emoji: "📐" },
  { id: 11, name: "Soldering Iron Kit (Professional)", price: 7, location: "FKEE Building", image: "https://images.unsplash.com/photo-1758270704464-f980b03b9633?w=400&h=300&fit=crop&auto=format", owner: "Danial", rating: 4.8, category: "tools", emoji: "🔩" },
  { id: 12, name: "Canon EOS M50 Camera + Lens", price: 20, location: "KK6", image: "https://images.unsplash.com/photo-1758270705482-cee87ea98738?w=400&h=300&fit=crop&auto=format", owner: "Aisha", rating: 4.9, category: "cameras", emoji: "📷" },
  { id: 13, name: "Raspberry Pi 4 Starter Kit", price: 10, location: "FSKTM Faculty", image: "https://images.unsplash.com/photo-1758270704840-0ac001215b55?w=400&h=300&fit=crop&auto=format", owner: "Bryan", rating: 4.7, category: "tools", emoji: "🖥️" },
  { id: 14, name: "Technical Drawing Set (Complete)", price: 5, location: "FKAAB Building", image: "https://images.unsplash.com/photo-1758685848208-e108b6af94cc?w=400&h=300&fit=crop&auto=format", owner: "Nadia", rating: 4.8, category: "tools", emoji: "📏" },
  { id: 15, name: "Portable WiFi Router (TP-Link)", price: 5, location: "KK7", image: "https://images.unsplash.com/photo-1758270705555-015de348a48a?w=400&h=300&fit=crop&auto=format", owner: "Farouk", rating: 4.6, category: "electronics", emoji: "📡" },
  { id: 16, name: "Thermodynamics Engineering Textbook", price: 3, location: "FKMP Building", image: "https://images.unsplash.com/photo-1663162550938-60f70fab5d31?w=400&h=300&fit=crop&auto=format", owner: "Rashid", rating: 4.5, category: "books", emoji: "🌡️" },
  { id: 17, name: "GoPro Hero 10 Action Camera", price: 18, location: "KK8", image: "https://images.unsplash.com/photo-1758270704763-22072a90d3b6?w=400&h=300&fit=crop&auto=format", owner: "Izzat", rating: 4.9, category: "cameras", emoji: "🎥" },
  { id: 18, name: "Vernier Caliper (Digital 150mm)", price: 3, location: "FKMP Building", image: "https://images.unsplash.com/photo-1574607383077-47ddc2dc51c4?w=400&h=300&fit=crop&auto=format", owner: "Syukri", rating: 4.7, category: "tools", emoji: "📐" },
];

const LOCATIONS = [
  "KK1", "KK2", "KK3", "KK4", "KK5", "KK6", "KK7", "KK8", "KK9", "KK10",
  "PTTA Library", "FKAAB Building", "FKEE Building", "FKMP Building",
  "FPTP Building", "FPTV Building", "FSKTM Faculty", "FAST Faculty", "FTK Building",
  "DTC (Main Hall)", "Sports Complex",
];

const CATEGORIES = [
  { value: "all", label: "All Items", emoji: "📦" },
  { value: "books", label: "Books", emoji: "📚" },
  { value: "electronics", label: "Electronics", emoji: "💻" },
  { value: "tools", label: "Tools", emoji: "🔧" },
  { value: "cameras", label: "Cameras", emoji: "📷" },
];

const CAT_COLORS: Record<string, string> = {
  books: "linear-gradient(135deg,#F97316,#FBBF24)",
  electronics: "linear-gradient(135deg,#3B82F6,#8B5CF6)",
  tools: "linear-gradient(135deg,#059669,#34D399)",
  cameras: "linear-gradient(135deg,#EC4899,#8B5CF6)",
  stationery: "linear-gradient(135deg,#FBBF24,#F97316)",
};

export function BrowsePage() {
  const [category, setCategory] = useState("all");
  const [maxPrice, setMaxPrice] = useState(50);
  const [location, setLocation] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("rating");

  const filtered = useMemo(() => {
    let result = ALL_ITEMS.filter((item) => {
      const matchCat = category === "all" || item.category === category;
      const matchPrice = item.price <= maxPrice;
      const matchLoc = location === "all" || item.location === location;
      const matchSearch = !searchQuery ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.owner.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.location.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchPrice && matchLoc && matchSearch;
    });
    if (sortBy === "rating") result = [...result].sort((a, b) => b.rating - a.rating);
    else if (sortBy === "price-asc") result = [...result].sort((a, b) => a.price - b.price);
    else if (sortBy === "price-desc") result = [...result].sort((a, b) => b.price - a.price);
    return result;
  }, [category, maxPrice, location, searchQuery, sortBy]);

  const clearAll = () => { setSearchQuery(""); setCategory("all"); setMaxPrice(50); setLocation("all"); };
  const hasFilters = searchQuery || category !== "all" || maxPrice < 50 || location !== "all";

  return (
    <div className="min-h-screen" style={{ background: "#F9FAFB" }}>
      {/* Single search header */}
      <div className="py-5 px-4" style={{ background: "linear-gradient(135deg, #059669 0%, #3B82F6 100%)" }}>
        <div className="max-w-7xl mx-auto">
          <h1 className="text-xl font-black text-white mb-3">🔍 Browse Items at UTHM</h1>
          <div className="relative max-w-2xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input type="text" value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search items, owners, locations..."
              className="w-full h-12 pl-12 pr-10 rounded-xl bg-white text-gray-800 focus:outline-none shadow-lg text-sm" />
            {searchQuery && (
              <button onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors">
                <X className="w-3.5 h-3.5 text-gray-500" />
              </button>
            )}
          </div>
          {/* Category quick filters */}
          <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
            {CATEGORIES.map((cat) => (
              <button key={cat.value} onClick={() => setCategory(cat.value)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all hover:scale-[1.03]"
                style={{
                  background: category === cat.value ? "white" : "rgba(255,255,255,0.2)",
                  color: category === cat.value ? "#059669" : "white",
                }}>
                {cat.emoji} {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-5">
        <div className="flex gap-5">
          {/* Filters Sidebar */}
          <aside className="w-52 shrink-0 hidden md:block">
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 sticky top-20">
              <div className="flex items-center gap-2 mb-4">
                <SlidersHorizontal className="w-4 h-4" style={{ color: "#059669" }} />
                <h3 className="font-black text-gray-800 text-sm">Filters</h3>
                {hasFilters && (
                  <button onClick={clearAll} className="ml-auto text-xs font-bold" style={{ color: "#EF4444" }}>Clear</button>
                )}
              </div>

              {/* Sort */}
              <div className="mb-4">
                <label className="block text-[10px] font-black text-gray-400 uppercase mb-2">Sort By</label>
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}
                  className="w-full h-9 px-3 rounded-xl bg-gray-50 border-2 border-transparent focus:border-[#059669] focus:outline-none text-xs appearance-none">
                  <option value="rating">⭐ Top Rated</option>
                  <option value="price-asc">💰 Price: Low to High</option>
                  <option value="price-desc">💰 Price: High to Low</option>
                </select>
              </div>

              {/* Price Range */}
              <div className="mb-4">
                <label className="block text-[10px] font-black text-gray-400 uppercase mb-2">Max Price (RM/day)</label>
                <input type="range" min="1" max="50" value={maxPrice}
                  onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                  className="w-full accent-[#059669]" />
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>RM 1</span>
                  <span className="font-black" style={{ color: "#059669" }}>RM {maxPrice}</span>
                </div>
              </div>

              {/* Location Filter */}
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase mb-2">Location</label>
                <select value={location} onChange={(e) => setLocation(e.target.value)}
                  className="w-full h-9 px-3 rounded-xl bg-gray-50 border-2 border-transparent focus:border-[#059669] focus:outline-none text-xs appearance-none">
                  <option value="all">All Locations</option>
                  {LOCATIONS.map((loc) => <option key={loc} value={loc}>{loc}</option>)}
                </select>
              </div>
            </div>
          </aside>

          {/* Items Grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-bold text-gray-500">
                {filtered.length} item{filtered.length !== 1 ? "s" : ""} found
                {searchQuery && <span style={{ color: "#3B82F6" }}> for "{searchQuery}"</span>}
              </p>
              {/* Mobile sort */}
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}
                className="md:hidden h-9 px-3 rounded-xl bg-white border-2 border-gray-100 text-xs appearance-none">
                <option value="rating">⭐ Top Rated</option>
                <option value="price-asc">💰 Low to High</option>
                <option value="price-desc">💰 High to Low</option>
              </select>
            </div>

            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-black text-gray-700 mb-2">No items found</h3>
                <p className="text-gray-400 text-sm mb-4">Try adjusting your search or filters</p>
                <button onClick={clearAll}
                  className="px-5 py-2.5 rounded-xl font-bold text-white text-sm"
                  style={{ background: "#059669" }}>Clear all filters</button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filtered.map((item) => (
                  <Link key={item.id} to={`/app/item/${item.id}`}
                    className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all hover:scale-[1.02] border border-gray-100 group">
                    <div className="aspect-[4/3] overflow-hidden bg-gray-100 relative">
                      <img src={item.image} alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                      <div className="absolute top-2 left-2 px-2 py-1 rounded-lg text-[10px] font-bold text-white"
                        style={{ background: CAT_COLORS[item.category] || "#6B7280" }}>
                        {item.emoji} {item.category}
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-gray-800 mb-1.5 line-clamp-2 group-hover:text-[#059669] transition-colors text-sm">
                        {item.name}
                      </h3>
                      <div className="flex items-center gap-1 mb-1">
                        <Star className="w-3.5 h-3.5 fill-[#FBBF24] text-[#FBBF24]" />
                        <span className="text-xs font-bold text-gray-700">{item.rating}</span>
                        <span className="text-xs text-gray-400">· {item.owner}</span>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-gray-400 mb-3">
                        <MapPin className="w-3 h-3" />{item.location}
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-xl font-black" style={{ color: "#059669" }}>RM{item.price}</span>
                          <span className="text-xs text-gray-400">/day</span>
                        </div>
                        <div className="px-3 py-1.5 rounded-xl text-xs font-bold text-white shadow"
                          style={{ background: "linear-gradient(135deg,#059669,#3B82F6)" }}>View →</div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
