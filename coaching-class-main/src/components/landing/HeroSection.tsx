import { motion } from "framer-motion";
import { Trophy, ArrowRight } from "lucide-react";

const APP_URL = "https://institute-management-027.vercel.app/";

const HeroSection = () => (
  <section className="relative md:pt-32 pt-40 pb-20 px-6 overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-indigo-950/40 dark:via-background dark:to-purple-950/40">
    {/* Decorative background blobs */}
    <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
    <div className="absolute top-0 -right-4 w-72 h-72 bg-indigo-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" style={{ animationDelay: "2s" }}></div>
    <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" style={{ animationDelay: "4s" }}></div>
    
    <div className="max-w-7xl mx-auto text-center relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 dark:bg-black/50 backdrop-blur-sm border border-indigo-100 dark:border-indigo-900 text-indigo-600 dark:text-indigo-400 text-xs font-bold mb-6 shadow-sm"
      >
        <Trophy size={14} className="text-yellow-500" /> Registration OPEN 2026-27
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-foreground mb-8 text-balance leading-[1.1]"
      >
        Where potential meets{" "}
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-600 to-indigo-600 dark:from-violet-400 dark:to-indigo-400">
          precision.
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
      >
        Advanced coaching management and result-oriented learning for the next generation of high-achievers.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="flex flex-col sm:flex-row justify-center gap-4"
      >
        <a
          href={APP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center justify-center gap-2 bg-gradient-to-r from-violet-600 to-indigo-600 text-white px-8 py-4 rounded-xl font-semibold shadow-lg shadow-indigo-200 dark:shadow-indigo-900/20 hover:scale-[1.02] hover:shadow-xl active:scale-[0.98] transition-all duration-200"
        >
          Get Started
          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-200" />
        </a>
        <a
          href="#results"
          className="inline-flex items-center justify-center gap-2 bg-white dark:bg-background border border-indigo-100 dark:border-indigo-900 text-foreground px-8 py-4 rounded-xl font-semibold shadow-sm hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors duration-200"
        >
          View Results
        </a>
      </motion.div>
    </div>
  </section>
);

export default HeroSection;
