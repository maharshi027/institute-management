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
  Sparkles,
  FlaskConical,
} from "lucide-react";
import ChemistryBackdrop from "./ChemistryBackdrop";

const highlights = [
  { icon: Users, value: "250+", label: "Students Enrolled" },
  { icon: Trophy, value: "97%", label: "Top Class 12 Score" },
  { icon: Award, value: "10+", label: "District Ranks" },
  { icon: BookOpenCheck, value: "10+ Yrs", label: "Teaching Excellence" },
];

const HeroSection = () => {
  const isLoggedIn = Boolean(localStorage.getItem("token"));

  return (
    <section className="relative pt-36 sm:pt-44 pb-24 px-4 sm:px-6 overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <ChemistryBackdrop />

      {/* Floating chemistry formula badges (desktop only) */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className="hidden lg:flex items-center gap-2 absolute top-44 left-[7%] bg-white/85 backdrop-blur-md border border-indigo-100 px-3.5 py-2 rounded-2xl shadow-lg shadow-indigo-500/10 text-xs font-bold text-indigo-700 z-10"
      >
        <FlaskConical size={15} className="text-fuchsia-500" />
        C₆H₆ • Organic Mastery
      </motion.div>

      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
        className="hidden lg:flex items-center gap-2 absolute top-52 right-[7%] bg-white/85 backdrop-blur-md border border-fuchsia-100 px-3.5 py-2 rounded-2xl shadow-lg shadow-fuchsia-500/10 text-xs font-bold text-fuchsia-700 z-10"
      >
        <Sparkles size={15} className="text-amber-500" />
        97% Peak UP Board
      </motion.div>

      <div className="max-w-7xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-sm border border-indigo-200/80 text-indigo-700 text-xs font-bold mb-6 shadow-sm"
        >
          <Trophy size={14} className="text-amber-500 animate-pulse" />
          Registration Open • Session 2026–27
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.55 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-foreground mb-6 text-balance leading-[1.08]"
        >
          Where potential meets{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-600 via-fuchsia-500 to-indigo-600 animate-gradient-x">
            precision.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.16, duration: 0.5 }}
          className="text-base sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Result-oriented Chemistry coaching for UP Board Class 10 &amp; 12 — now
          powered by an integrated management portal for batches, students, and
          fees.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.24, duration: 0.5 }}
          className="flex flex-col sm:flex-row justify-center gap-4 mb-16"
        >
          <Link
            to={isLoggedIn ? "/dashboard" : "/login"}
            className="group relative overflow-hidden inline-flex items-center justify-center gap-2 bg-gradient-to-r from-violet-600 via-indigo-600 to-violet-600 animate-gradient-x text-white px-8 py-4 rounded-xl font-semibold shadow-xl shadow-indigo-500/30 hover:scale-[1.03] hover:shadow-2xl active:scale-[0.98] transition-all"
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
            className="inline-flex items-center justify-center gap-2 bg-white/90 backdrop-blur-sm border border-indigo-200 text-foreground px-8 py-4 rounded-xl font-semibold shadow-sm hover:bg-indigo-50 hover:border-indigo-300 hover:-translate-y-0.5 transition-all"
          >
            Apply for Admission
          </a>
        </motion.div>

        {/* Highlight strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.34, duration: 0.5 }}
          className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
                className="bg-white/85 backdrop-blur-md border border-indigo-100 rounded-2xl p-4 sm:p-5 shadow-md shadow-indigo-500/5 hover:shadow-xl hover:shadow-indigo-500/15 hover:border-indigo-200 transition-colors"
                style={{ transitionDelay: `${index * 20}ms` }}
              >
                <div className="w-10 h-10 mx-auto mb-2.5 rounded-xl bg-gradient-to-br from-violet-50 to-indigo-100 text-indigo-600 flex items-center justify-center">
                  <Icon size={19} />
                </div>
                <div className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-indigo-900 to-violet-700">
                  {item.value}
                </div>
                <div className="text-xs font-medium text-muted-foreground mt-0.5">
                  {item.label}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
