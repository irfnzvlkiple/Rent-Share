import { useEffect } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { GraduationCap, RefreshCw } from "lucide-react";

export function SplashScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/login");
    }, 2800);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #059669 0%, #3B82F6 50%, #8B5CF6 100%)" }}
    >
      {/* Animated background circles */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="absolute top-10 left-10 w-64 h-64 rounded-full bg-white"
      />
      <motion.div
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.05, 0.15, 0.05] }}
        transition={{ duration: 3.5, repeat: Infinity }}
        className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-white"
      />
      <motion.div
        animate={{ scale: [1, 1.3, 1], opacity: [0.07, 0.15, 0.07] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute top-1/3 -right-8 w-48 h-48 rounded-full bg-[#FBBF24]"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.7, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="text-center relative z-10"
      >
        {/* Logo Mark */}
        <motion.div
          initial={{ rotate: -10 }}
          animate={{ rotate: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex items-center justify-center mb-6"
        >
          <div className="relative">
            {/* Main badge shape */}
            <div className="w-24 h-24 rounded-3xl bg-white shadow-2xl flex items-center justify-center">
              <div className="relative flex items-center justify-center">
                <GraduationCap className="w-10 h-10" style={{ color: "#059669" }} />
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                  className="absolute -bottom-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center"
                  style={{ background: "#3B82F6" }}
                >
                  <RefreshCw className="w-3.5 h-3.5 text-white" />
                </motion.div>
              </div>
            </div>
            {/* Plus badge */}
            <div
              className="absolute -top-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center text-white font-black text-lg shadow-lg"
              style={{ background: "#FBBF24" }}
            >
              +
            </div>
          </div>
        </motion.div>

        {/* Brand name */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <h1 className="text-5xl font-black text-white mb-2 drop-shadow-lg">
            Rent Share<span style={{ color: "#FBBF24" }}>+</span>
          </h1>
          <p className="text-white/80 text-lg font-medium">Smart Campus Resource System 🎓</p>
        </motion.div>

        {/* Loading dots */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex justify-center gap-2 mt-8"
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{ scale: [1, 1.5, 1], opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
              className="w-2.5 h-2.5 rounded-full bg-white"
            />
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}
