import { useState } from "react";
import { Outlet, Link, useLocation, useNavigate } from "react-router";
import { Home, Upload, User, GraduationCap, Menu, X, LogOut, ChevronDown } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const isActive = (path: string) => {
    if (path === "/app" && location.pathname === "/app") return true;
    if (path !== "/app" && location.pathname.startsWith(path)) return true;
    return false;
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const firstName = user?.name?.split(" ")[0] || "Student";

  const navLinks = [
    { to: "/app", label: "🏠 Home" },
    { to: "/app/browse", label: "🔍 Browse" },
    { to: "/app/requests", label: "📋 Requests" },
    { to: "/app/nearby", label: "🗺️ Campus Map" },
  ];

  return (
    <div className="min-h-screen" style={{ background: "#F9FAFB" }}>
      {/* Top Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/app" className="flex items-center gap-2.5 shrink-0">
            <div className="relative">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-md"
                style={{ background: "linear-gradient(135deg, #059669, #3B82F6)" }}>
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center text-white font-black shadow"
                style={{ background: "#FBBF24", fontSize: "9px" }}>+</div>
            </div>
            <div className="leading-none">
              <div className="font-black text-base" style={{ color: "#059669" }}>Rent</div>
              <div className="font-black text-base -mt-1" style={{ color: "#3B82F6" }}>
                Share<span style={{ color: "#FBBF24" }}>+</span>
              </div>
            </div>
          </Link>

          {/* Nav Links - desktop */}
          <nav className="hidden md:flex items-center gap-1 flex-1 justify-center">
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to}
                className="px-3 py-2 rounded-xl text-sm font-bold transition-all"
                style={{
                  color: isActive(link.to) ? "#059669" : "#6B7280",
                  background: isActive(link.to) ? "#E8F8F3" : "transparent",
                }}>
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-2">
            <Link to="/app/upload"
              className="px-4 py-2 rounded-xl font-bold text-sm text-white transition-all hover:scale-[1.02] shadow"
              style={{ background: "linear-gradient(135deg, #059669, #3B82F6)" }}>
              + Upload
            </Link>

            {/* Profile dropdown */}
            <div className="relative">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl border-2 border-gray-100 hover:border-gray-200 transition-all"
              >
                <div className="w-7 h-7 rounded-xl flex items-center justify-center text-white text-xs font-black"
                  style={{ background: "linear-gradient(135deg, #059669, #3B82F6)" }}>
                  {firstName.charAt(0)}
                </div>
                <span className="text-sm font-bold text-gray-700 max-w-[100px] truncate">{firstName}</span>
                <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-50">
                  <div className="px-4 py-3 border-b border-gray-50">
                    <p className="text-sm font-black text-gray-800 truncate">{user?.name}</p>
                    <p className="text-xs text-gray-400 truncate">{user?.studentId}</p>
                  </div>
                  <Link to="/app/profile" onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-3 px-4 py-2.5 text-sm font-bold text-gray-600 hover:bg-gray-50 transition-colors">
                    <User className="w-4 h-4" /> My Profile
                  </Link>
                  <Link to="/app/upload" onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-3 px-4 py-2.5 text-sm font-bold text-gray-600 hover:bg-gray-50 transition-colors">
                    <Upload className="w-4 h-4" /> Upload Item
                  </Link>
                  <button onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-bold text-red-500 hover:bg-red-50 transition-colors border-t border-gray-50">
                    <LogOut className="w-4 h-4" /> Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <button className="md:hidden w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-5 h-5 text-gray-600" /> : <Menu className="w-5 h-5 text-gray-600" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-4 py-3 space-y-1">
            {/* User info */}
            <div className="flex items-center gap-3 px-3 py-3 mb-2 bg-gray-50 rounded-xl">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-black"
                style={{ background: "linear-gradient(135deg, #059669, #3B82F6)" }}>
                {firstName.charAt(0)}
              </div>
              <div>
                <p className="text-sm font-black text-gray-800">{user?.name}</p>
                <p className="text-xs text-gray-400">{user?.studentId}</p>
              </div>
            </div>
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to} onClick={() => setMobileMenuOpen(false)}
                className="flex items-center px-4 py-2.5 rounded-xl text-sm font-bold transition-all"
                style={{
                  color: isActive(link.to) ? "#059669" : "#6B7280",
                  background: isActive(link.to) ? "#E8F8F3" : "transparent",
                }}>
                {link.label}
              </Link>
            ))}
            <Link to="/app/upload" onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center w-full py-2.5 rounded-xl font-bold text-sm text-white mt-2"
              style={{ background: "linear-gradient(135deg, #059669, #3B82F6)" }}>
              + Upload Item
            </Link>
            <button onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold text-sm text-red-500 bg-red-50 mt-1">
              <LogOut className="w-4 h-4" /> Sign Out
            </button>
          </div>
        )}
      </header>

      {/* Overlay to close dropdown */}
      {profileOpen && <div className="fixed inset-0 z-40" onClick={() => setProfileOpen(false)} />}

      {/* Main Content */}
      <main className="pt-16 pb-16 md:pb-0">
        <Outlet />
      </main>

      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 z-50 px-2 py-2">
        <div className="flex justify-around">
          {[
            { to: "/app", icon: "🏠", label: "Home" },
            { to: "/app/browse", icon: "🔍", label: "Browse" },
            { to: "/app/requests", icon: "📋", label: "Requests" },
            { to: "/app/nearby", icon: "🗺️", label: "Map" },
            { to: "/app/profile", icon: "👤", label: "Profile" },
          ].map((item) => (
            <Link key={item.to} to={item.to}
              className="flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl transition-all"
              style={{ color: isActive(item.to) ? "#059669" : "#9CA3AF" }}>
              <span className="text-xl">{item.icon}</span>
              <span className="text-[10px] font-bold">{item.label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 mt-8 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #059669, #3B82F6)" }}>
                <GraduationCap className="w-4 h-4 text-white" />
              </div>
              <span className="font-black text-gray-700">Rent Share<span style={{ color: "#FBBF24" }}>+</span></span>
            </div>
            <p className="text-xs text-gray-400">© 2026 Rent Share+ · UTHM Campus · For students only 🎓</p>
            <button onClick={handleLogout}
              className="flex items-center gap-1.5 text-xs font-bold text-red-400 hover:text-red-600 transition-colors">
              <LogOut className="w-3.5 h-3.5" /> Sign Out
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
