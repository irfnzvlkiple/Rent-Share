import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Search, ArrowRight, Star, MapPin } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const FEATURED_ITEMS = [
  {
    id: 1,
    name: "Engineering Calculator (Casio FX-991ES)",
    price: 5,
    location: "KK3",
    image: "https://images.unsplash.com/photo-1574607383077-47ddc2dc51c4?w=400&h=300&fit=crop&auto=format",
    owner: "Ahmad",
    rating: 4.8,
    emoji: "🔢",
    badge: "🔥 Popular",
    badgeColor: "#EF4444",
  },
  {
    id: 2,
    name: "Data Structures Textbook",
    price: 3,
    location: "FSKTM Faculty",
    image: "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?w=400&h=300&fit=crop&auto=format",
    owner: "Sarah",
    rating: 5.0,
    emoji: "📚",
    badge: "⭐ Top Rated",
    badgeColor: "#F59E0B",
  },
  {
    id: 3,
    name: "Laptop Stand (Adjustable)",
    price: 4,
    location: "KK5",
    image: "https://images.unsplash.com/photo-1625297671662-f073f2a91528?w=400&h=300&fit=crop&auto=format",
    owner: "Wei Ming",
    rating: 4.9,
    emoji: "💻",
    badge: "✨ New",
    badgeColor: "#8B5CF6",
  },
  {
    id: 4,
    name: "Portable Power Bank 20000mAh",
    price: 6,
    location: "PTTA Library",
    image: "https://images.unsplash.com/photo-1566554738544-d962991c3fee?w=400&h=300&fit=crop&auto=format",
    owner: "Siti",
    rating: 4.7,
    emoji: "🔋",
    badge: "🎯 Best Value",
    badgeColor: "#059669",
  },
];

const COMMUNITY_STATS = [
  { icon: "👥", value: "2,400+", label: "Students" },
  { icon: "📦", value: "850+", label: "Items" },
  { icon: "🤝", value: "3,200+", label: "Borrows" },
  { icon: "⭐", value: "4.9", label: "Avg Rating" },
];

export function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const { user } = useAuth();
  const firstName = user?.name?.split(" ")[0] || "Student";

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/app/browse${searchQuery.trim() ? `?q=${encodeURIComponent(searchQuery)}` : ""}`);
  };

  return (
    <div className="min-h-screen" style={{ background: "#F9FAFB" }}>
      {/* Hero Section */}
      <div className="relative overflow-hidden" style={{ background: "linear-gradient(135deg, #059669 0%, #3B82F6 60%, #8B5CF6 100%)" }}>
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-8 right-12 text-8xl opacity-10 select-none">🎓</div>
          <div className="absolute bottom-4 right-1/4 text-6xl opacity-10 select-none">📚</div>
          <div className="absolute top-4 left-1/3 text-5xl opacity-10 select-none">💻</div>
        </div>
        <div className="max-w-7xl mx-auto px-4 py-10 relative z-10">
          <p className="text-white/80 text-sm font-medium mb-1">Good day 🌤️</p>
          <h1 className="text-3xl font-black text-white mb-1">Welcome, {firstName}! 👋</h1>
          <p className="text-white/70 text-sm mb-6">Find what you need from fellow UTHM students</p>
          <form onSubmit={handleSearch} className="max-w-2xl">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input type="text" value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search books, calculators, laptops, tools..."
                className="w-full h-13 pl-12 pr-28 rounded-2xl bg-white text-gray-800 border-none focus:outline-none shadow-2xl text-sm"
                style={{ height: "52px" }}
              />
              <button type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 h-9 px-4 rounded-xl font-bold text-white text-sm transition-all hover:scale-[1.02]"
                style={{ background: "linear-gradient(135deg, #059669, #3B82F6)" }}>
                Search 🔍
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Stats strip */}
      <div className="bg-white border-b border-gray-100 py-2.5">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-4 gap-4">
            {COMMUNITY_STATS.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-base">{s.icon}</div>
                <div className="font-black text-gray-800 text-sm">{s.value}</div>
                <div className="text-[10px] text-gray-400">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-7">
        {/* Quick Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {[
            { to: "/app/browse", bg: "linear-gradient(135deg,#059669,#34D399)", emoji: "📦", title: "Find Item", desc: "Browse items from UTHM students", label: "Browse now" },
            { to: "/app/requests", bg: "linear-gradient(135deg,#3B82F6,#60A5FA)", emoji: "📋", title: "Request Item", desc: "Ask the community for items", label: "Create request" },
            { to: "/app/nearby", bg: "linear-gradient(135deg,#FBBF24,#F97316)", emoji: "🗺️", title: "Campus Map", desc: "Find items near you on campus", label: "View map" },
          ].map((card) => (
            <Link key={card.to} to={card.to}
              className="rounded-2xl p-5 shadow-lg hover:shadow-xl transition-all hover:scale-[1.03] group overflow-hidden relative"
              style={{ background: card.bg }}>
              <div className="absolute top-3 right-4 text-5xl opacity-20 select-none">{card.emoji}</div>
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center mb-3 text-2xl">{card.emoji}</div>
              <h3 className="text-lg font-black text-white mb-1">{card.title}</h3>
              <p className="text-white/80 text-xs mb-2">{card.desc}</p>
              <div className="flex items-center text-white font-bold text-xs">
                {card.label} <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>

        {/* Category chips */}
        <div className="flex gap-2.5 overflow-x-auto pb-2 mb-7 scrollbar-hide">
          {[
            { emoji: "📚", label: "Books" },
            { emoji: "💻", label: "Electronics" },
            { emoji: "🔧", label: "Tools" },
            { emoji: "🎒", label: "Stationery" },
            { emoji: "📷", label: "Cameras" },
            { emoji: "⚡", label: "Components" },
            { emoji: "🖨️", label: "Equipment" },
          ].map((cat) => (
            <Link key={cat.label} to="/app/browse"
              className="flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-white shadow-sm border border-gray-100 hover:shadow-md transition-all hover:scale-[1.03] whitespace-nowrap font-bold text-sm text-gray-700">
              {cat.emoji} {cat.label}
            </Link>
          ))}
        </div>

        {/* Featured Items */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-black text-gray-800">🔥 Featured Items</h2>
            <Link to="/app/browse" className="text-sm font-bold flex items-center gap-1 hover:underline" style={{ color: "#059669" }}>
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FEATURED_ITEMS.map((item) => (
              <Link key={item.id} to={`/app/item/${item.id}`}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all hover:scale-[1.02] border border-gray-100 group">
                <div className="aspect-[4/3] overflow-hidden bg-gray-100 relative">
                  <img src={item.image} alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                  <div className="absolute top-2 left-2 px-2 py-1 rounded-lg text-xs font-bold text-white"
                    style={{ background: item.badgeColor }}>{item.badge}</div>
                </div>
                <div className="p-3">
                  <h3 className="font-bold text-gray-800 mb-1 line-clamp-2 group-hover:text-[#059669] transition-colors text-xs">
                    {item.emoji} {item.name}
                  </h3>
                  <div className="flex items-center gap-1 mb-1">
                    <Star className="w-3 h-3 fill-[#FBBF24] text-[#FBBF24]" />
                    <span className="text-xs font-bold text-gray-700">{item.rating}</span>
                    <span className="text-xs text-gray-400">· {item.owner}</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-gray-400 mb-2">
                    <MapPin className="w-3 h-3" />{item.location}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-black" style={{ color: "#059669" }}>RM{item.price}<span className="text-xs font-normal text-gray-400">/day</span></span>
                    <div className="px-2.5 py-1 rounded-lg text-xs font-bold text-white" style={{ background: "linear-gradient(135deg,#059669,#3B82F6)" }}>View →</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Newly Added */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-black text-gray-800">✨ Newly Added</h2>
            <Link to="/app/browse" className="text-sm font-bold flex items-center gap-1 hover:underline" style={{ color: "#3B82F6" }}>
              See all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { id: 7, name: "Arduino Starter Kit", price: 8, location: "FKEE Block", image: "https://images.unsplash.com/photo-1709880945165-d2208c6ad2ec?w=400&h=300&fit=crop&auto=format", owner: "Zack", rating: 4.9, emoji: "⚡" },
              { id: 8, name: "Wireless Mouse & Keyboard", price: 3, location: "KK2", image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400&h=300&fit=crop&auto=format", owner: "Kumar", rating: 4.6, emoji: "🖱️" },
              { id: 6, name: "Physics Lab Manual", price: 2, location: "FAST Faculty", image: "https://images.unsplash.com/photo-1758270704763-22072a90d3b6?w=400&h=300&fit=crop&auto=format", owner: "Lisa", rating: 4.8, emoji: "🔬" },
            ].map((item) => (
              <Link key={item.id} to={`/app/item/${item.id}`}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all hover:scale-[1.02] border border-gray-100 group flex">
                <div className="w-24 h-24 shrink-0 overflow-hidden bg-gray-100">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="flex-1 p-3">
                  <h3 className="font-bold text-gray-800 text-xs mb-1 line-clamp-2 group-hover:text-[#059669] transition-colors">{item.emoji} {item.name}</h3>
                  <div className="flex items-center gap-1 mb-0.5">
                    <Star className="w-2.5 h-2.5 fill-[#FBBF24] text-[#FBBF24]" />
                    <span className="text-xs text-gray-600">{item.rating}</span>
                  </div>
                  <div className="text-xs text-gray-400 mb-1 flex items-center gap-0.5"><MapPin className="w-2.5 h-2.5" />{item.location}</div>
                  <span className="text-sm font-black" style={{ color: "#059669" }}>RM{item.price}/day</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
