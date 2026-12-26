import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Trophy,
  ArrowRight,
  LayoutDashboard,
  ShieldCheck,
  Users,
  Award,
  BookOpenCheck,
} from "lucide-react";

const highlights = [
  { icon: Users, value: "250+", label: "Students Enrolled" },
  { icon: Trophy, value: "97%", label: "Top Class 12 Score" },
  { icon: Award, value: "10+", label: "District Ranks" },
  { icon: BookOpenCheck, value: "10+ Yrs", label: "Teaching Excellence" },
];

const HeroSection = () => {
  const isLoggedIn = Boolean(localStorage.getItem("token"));

  return (
    <section className="relative pt-36 sm:pt-40 pb-20 px-4 sm:px-6 overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Decorative background blobs */}
      <div className="pointer-events-none absolute -top-12 -left-16 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-35" />
      <div className="pointer-events-none absolute top-10 -right-16 w-80 h-80 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-35" />
      <div className="pointer-events-none absolute -bottom-16 left-1/3 w-80 h-80 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-25" />

      <div className="max-w-7xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-sm border border-indigo-200/80 text-indigo-700 text-xs font-bold mb-6 shadow-sm"
        >
          <Trophy size={14} className="text-amber-500" />
          Registration Open • Session 2026–27
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.45 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-foreground mb-6 text-balance leading-[1.08]"
        >
          Where potential meets{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-600 via-indigo-600 to-fuchsia-600">
            precision.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.16, duration: 0.45 }}
          className="text-base sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Result-oriented Chemistry coaching for UP Board Class 10 &amp; 12 — now
          powered by an integrated management portal for batches, students, and
          fees.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.24, duration: 0.45 }}
          className="flex flex-col sm:flex-row justify-center gap-4 mb-16"
        >
          <Link
            to={isLoggedIn ? "/dashboard" : "/login"}
            className="group inline-flex items-center justify-center gap-2 bg-gradient-to-r from-violet-600 to-indigo-600 text-white px-8 py-4 rounded-xl font-semibold shadow-lg shadow-indigo-500/25 hover:scale-[1.02] hover:shadow-xl active:scale-[0.98] transition-all"
          >
            {isLoggedIn ? (
              <>
                <LayoutDashboard size={18} />
                Open Management Dashboard
              </>
            ) : (
              <>
                <ShieldCheck size={18} />
                Access Management Portal
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </>
            )}
          </Link>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 bg-white border border-indigo-200 text-foreground px-8 py-4 rounded-xl font-semibold shadow-sm hover:bg-indigo-50/70 transition-colors"
          >
            Apply for Admission
          </a>
        </motion.div>

        {/* Highlight strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.32, duration: 0.45 }}
          className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="bg-white/80 backdrop-blur-md border border-indigo-100 rounded-2xl p-4 sm:p-5 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-9 h-9 mx-auto mb-2.5 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <Icon size={18} />
                </div>
                <div className="text-2xl font-black text-foreground">
                  {item.value}
                </div>
                <div className="text-xs font-medium text-muted-foreground mt-0.5">
                  {item.label}
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
