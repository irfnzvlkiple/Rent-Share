import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { Lock, User, GraduationCap, Eye, EyeOff, IdCard } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ name: "", studentId: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) { setError("Please enter your name."); return; }
    if (!form.studentId.trim()) { setError("Please enter your Student ID."); return; }
    setError("");
    login({
      name: form.name.trim(),
      studentId: form.studentId.trim(),
      faculty: "Faculty of Computer Science and Information Technology (FSKTM)",
      hostelBlock: "KK1",
      phone: "+60 12-000 0000",
    });
    navigate("/app");
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ background: "linear-gradient(135deg, #059669 0%, #3B82F6 50%, #FBBF24 100%)" }}
    >
      {/* Decorative blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -left-20 w-64 h-64 rounded-full opacity-20 bg-white" />
        <div className="absolute top-1/3 -right-16 w-48 h-48 rounded-full opacity-20 bg-white" />
        <div className="absolute -bottom-16 left-1/4 w-56 h-56 rounded-full opacity-20 bg-white" />
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="relative w-16 h-16">
              <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center shadow-2xl">
                <GraduationCap className="w-8 h-8" style={{ color: "#059669" }} />
              </div>
              <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center" style={{ background: "#FBBF24" }}>
                <span className="text-[10px] font-black text-white">+</span>
              </div>
            </div>
            <div className="text-left">
              <div className="font-black text-2xl leading-tight text-white drop-shadow">Rent</div>
              <div className="font-black text-2xl leading-tight text-white drop-shadow">
                Share<span style={{ color: "#FBBF24" }}>+</span>
              </div>
            </div>
          </div>
          <p className="text-white/90 font-medium">UTHM Campus Resource System 🎓</p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8">
          <h1 className="text-2xl font-black text-gray-800 mb-1">Welcome back! 👋</h1>
          <p className="text-gray-400 text-sm mb-6">Sign in with your UTHM Student ID</p>

          {error && (
            <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm font-medium">
              ⚠️ {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-gray-600 mb-2">Your Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g., Ahmad bin Abdullah"
                  className="w-full h-12 pl-10 pr-4 rounded-xl bg-gray-50 border-2 border-transparent focus:outline-none transition-all"
                  onFocus={(e) => (e.target.style.borderColor = "#059669")}
                  onBlur={(e) => (e.target.style.borderColor = "transparent")}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-600 mb-2">Student ID</label>
              <div className="relative">
                <IdCard className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={form.studentId}
                  onChange={(e) => setForm({ ...form, studentId: e.target.value })}
                  placeholder="e.g., BC230001"
                  className="w-full h-12 pl-10 pr-4 rounded-xl bg-gray-50 border-2 border-transparent focus:outline-none transition-all"
                  onFocus={(e) => (e.target.style.borderColor = "#059669")}
                  onBlur={(e) => (e.target.style.borderColor = "transparent")}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-600 mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="Enter your password"
                  className="w-full h-12 pl-10 pr-12 rounded-xl bg-gray-50 border-2 border-transparent focus:outline-none transition-all"
                  onFocus={(e) => (e.target.style.borderColor = "#059669")}
                  onBlur={(e) => (e.target.style.borderColor = "transparent")}
                  required
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full h-12 rounded-xl font-bold text-white transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg mt-2"
              style={{ background: "linear-gradient(135deg, #059669, #3B82F6)" }}
            >
              Sign In 🚀
            </button>
          </form>

          <div className="relative my-5">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-100" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="bg-white px-3 text-gray-400">New to Rent Share+?</span>
            </div>
          </div>

          <Link
            to="/register"
            className="w-full h-12 rounded-xl font-bold border-2 flex items-center justify-center transition-all hover:scale-[1.02]"
            style={{ borderColor: "#059669", color: "#059669" }}
          >
            Create Account ✨
          </Link>

          <div className="mt-4 p-3 bg-amber-50 rounded-xl border border-amber-100">
            <p className="text-xs text-center text-amber-700 font-medium">
              🎓 For UTHM registered students only
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
