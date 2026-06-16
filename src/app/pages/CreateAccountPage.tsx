import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { User, Lock, GraduationCap, Eye, EyeOff, CheckCircle2, IdCard, Phone } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const UTHM_FACULTIES = [
  { code: "FKAAB", name: "Civil Engineering and Built Environment (FKAAB)" },
  { code: "FKEE", name: "Electrical and Electronic Engineering (FKEE)" },
  { code: "FKMP", name: "Mechanical and Manufacturing Engineering (FKMP)" },
  { code: "FPTP", name: "Technology Management and Business (FPTP)" },
  { code: "FPTV", name: "Technical and Vocational Education (FPTV)" },
  { code: "FSKTM", name: "Computer Science and Information Technology (FSKTM)" },
  { code: "FAST", name: "Applied Sciences and Technology (FAST)" },
  { code: "FTK", name: "Engineering Technology (FTK)" },
];

const UTHM_HOSTELS = [
  "KK1 (Kolej Kediaman 1)",
  "KK2 (Kolej Kediaman 2)",
  "KK3 (Kolej Kediaman 3)",
  "KK4 (Kolej Kediaman 4)",
  "KK5 (Kolej Kediaman 5)",
  "KK6 (Kolej Kediaman 6)",
  "KK7 (Kolej Kediaman 7)",
  "KK8 (Kolej Kediaman 8)",
  "KK9 (Kolej Kediaman 9)",
  "KK10 (Kolej Kediaman 10)",
  "Off Campus",
];

export function CreateAccountPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    name: "",
    studentId: "",
    faculty: "",
    hostelBlock: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) setStep(2);
    else {
      login({
        name: form.name.trim(),
        studentId: form.studentId.trim(),
        faculty: form.faculty,
        hostelBlock: form.hostelBlock,
        phone: form.phone,
      });
      setStep(3);
      setTimeout(() => navigate("/app"), 2000);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ background: "linear-gradient(135deg, #059669/10, #3B82F6/10, #FBBF24/10)", backgroundColor: "#F0FDF9" }}
    >
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-6">
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="relative w-14 h-14">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg" style={{ background: "linear-gradient(135deg, #059669, #3B82F6)" }}>
                <GraduationCap className="w-7 h-7 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center" style={{ background: "#FBBF24" }}>
                <span className="text-[9px] font-black text-white">+</span>
              </div>
            </div>
            <div className="text-left">
              <div className="font-black text-xl leading-tight" style={{ color: "#059669" }}>Rent</div>
              <div className="font-black text-xl leading-tight" style={{ color: "#3B82F6" }}>Share<span style={{ color: "#FBBF24" }}>+</span></div>
            </div>
          </div>
          <h1 className="text-xl font-black text-gray-800">Create UTHM Account 🎉</h1>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center justify-center gap-2 mb-5">
          {[1, 2].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all"
                style={{ background: step >= s ? "#059669" : "#E5E7EB", color: step >= s ? "white" : "#9CA3AF" }}>
                {step > s ? <CheckCircle2 className="w-4 h-4" /> : s}
              </div>
              {s < 2 && <div className="w-12 h-1 rounded" style={{ background: step > s ? "#059669" : "#E5E7EB" }} />}
            </div>
          ))}
        </div>

        {step === 3 ? (
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <div className="w-20 h-20 rounded-full bg-[#059669]/10 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-10 h-10 text-[#059669]" />
            </div>
            <h2 className="text-2xl font-black text-gray-800 mb-2">Account Created! 🥳</h2>
            <p className="text-gray-400">Welcome to Rent Share+, redirecting...</p>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-base font-bold text-gray-600 mb-5">
              {step === 1 ? "📋 Step 1: Your Details" : "🔒 Step 2: Set Password"}
            </h2>
            <form onSubmit={handleNext} className="space-y-4">
              {step === 1 && (
                <>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input type="text" value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="e.g., Ahmad bin Abdullah"
                        className="w-full h-11 pl-9 pr-4 rounded-xl bg-gray-50 border-2 border-transparent focus:border-[#059669] focus:outline-none transition-all text-sm"
                        required />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5">Student ID (Matric No.)</label>
                    <div className="relative">
                      <IdCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input type="text" value={form.studentId}
                        onChange={(e) => setForm({ ...form, studentId: e.target.value })}
                        placeholder="e.g., BC230001"
                        className="w-full h-11 pl-9 pr-4 rounded-xl bg-gray-50 border-2 border-transparent focus:border-[#059669] focus:outline-none transition-all text-sm"
                        required />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5">Faculty</label>
                    <select value={form.faculty}
                      onChange={(e) => setForm({ ...form, faculty: e.target.value })}
                      className="w-full h-11 px-4 rounded-xl bg-gray-50 border-2 border-transparent focus:border-[#059669] focus:outline-none transition-all text-sm appearance-none"
                      required>
                      <option value="">Select your faculty</option>
                      {UTHM_FACULTIES.map((f) => (
                        <option key={f.code} value={f.name}>{f.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5">Hostel / Kolej Kediaman</label>
                    <select value={form.hostelBlock}
                      onChange={(e) => setForm({ ...form, hostelBlock: e.target.value })}
                      className="w-full h-11 px-4 rounded-xl bg-gray-50 border-2 border-transparent focus:border-[#059669] focus:outline-none transition-all text-sm appearance-none"
                      required>
                      <option value="">Select your hostel</option>
                      {UTHM_HOSTELS.map((h) => (
                        <option key={h} value={h}>{h}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5">Phone Number</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input type="tel" value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+60 12-345 6789"
                        className="w-full h-11 pl-9 pr-4 rounded-xl bg-gray-50 border-2 border-transparent focus:border-[#059669] focus:outline-none transition-all text-sm"
                        required />
                    </div>
                  </div>
                </>
              )}
              {step === 2 && (
                <>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5">Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input type={showPassword ? "text" : "password"} value={form.password}
                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                        placeholder="Create a strong password"
                        className="w-full h-11 pl-9 pr-12 rounded-xl bg-gray-50 border-2 border-transparent focus:border-[#059669] focus:outline-none transition-all text-sm"
                        required />
                      <button type="button" onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5">Confirm Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input type="password" value={form.confirmPassword}
                        onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                        placeholder="Confirm your password"
                        className="w-full h-11 pl-9 pr-4 rounded-xl bg-gray-50 border-2 border-transparent focus:border-[#059669] focus:outline-none transition-all text-sm"
                        required />
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-amber-50 border border-amber-100">
                    <p className="text-xs text-amber-700 font-medium">
                      🔐 By creating an account you confirm you are a registered UTHM student.
                    </p>
                  </div>
                </>
              )}
              <button type="submit"
                className="w-full h-11 rounded-xl font-bold text-white transition-all hover:scale-[1.02] shadow-lg"
                style={{ background: "linear-gradient(135deg, #059669, #3B82F6)" }}>
                {step === 1 ? "Continue →" : "Create Account 🎉"}
              </button>
            </form>
          </div>
        )}

        <p className="text-center text-sm text-gray-500 mt-5">
          Already have an account?{" "}
          <Link to="/login" className="font-bold" style={{ color: "#059669" }}>Sign In</Link>
        </p>
      </div>
    </div>
  );
}
