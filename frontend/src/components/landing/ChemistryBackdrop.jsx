import { motion } from "framer-motion";

const floatingParticles = [
  { left: "6%", top: "20%", size: 10, delay: 0, duration: 7, color: "bg-violet-400/50" },
  { left: "14%", top: "68%", size: 14, delay: 1.2, duration: 9, color: "bg-indigo-400/40" },
  { left: "24%", top: "30%", size: 8, delay: 0.6, duration: 8, color: "bg-fuchsia-400/50" },
  { left: "36%", top: "82%", size: 12, delay: 1.8, duration: 10, color: "bg-sky-400/45" },
  { left: "62%", top: "18%", size: 9, delay: 0.9, duration: 7.5, color: "bg-indigo-400/50" },
  { left: "74%", top: "74%", size: 15, delay: 1.5, duration: 9.5, color: "bg-violet-400/40" },
  { left: "86%", top: "26%", size: 11, delay: 0.3, duration: 8.5, color: "bg-pink-400/45" },
  { left: "92%", top: "60%", size: 8, delay: 2.1, duration: 7.2, color: "bg-amber-400/45" },
  { left: "48%", top: "14%", size: 7, delay: 1.1, duration: 6.8, color: "bg-fuchsia-400/45" },
  { left: "80%", top: "86%", size: 10, delay: 0.4, duration: 8.2, color: "bg-sky-400/40" },
];

const BenzeneRing = ({ className }) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <polygon
      points="50,6 88,28 88,72 50,94 12,72 12,28"
      stroke="currentColor"
      strokeWidth="2.5"
    />
    <circle cx="50" cy="50" r="22" stroke="currentColor" strokeWidth="2" strokeDasharray="6 4" />
    <circle cx="50" cy="6" r="4" fill="currentColor" />
    <circle cx="88" cy="28" r="4" fill="currentColor" />
    <circle cx="88" cy="72" r="4" fill="currentColor" />
    <circle cx="50" cy="94" r="4" fill="currentColor" />
    <circle cx="12" cy="72" r="4" fill="currentColor" />
    <circle cx="12" cy="28" r="4" fill="currentColor" />
  </svg>
);

const AtomOrbit = ({ className }) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <ellipse cx="60" cy="60" rx="50" ry="18" stroke="currentColor" strokeWidth="1.8" />
    <ellipse
      cx="60"
      cy="60"
      rx="50"
      ry="18"
      transform="rotate(60 60 60)"
      stroke="currentColor"
      strokeWidth="1.8"
    />
    <ellipse
      cx="60"
      cy="60"
      rx="50"
      ry="18"
      transform="rotate(-60 60 60)"
      stroke="currentColor"
      strokeWidth="1.8"
    />
    <circle cx="60" cy="60" r="6" fill="currentColor" />
  </svg>
);

const ChemistryBackdrop = () => (
  <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
    {/* Subtle dot grid fading at edges */}
    <div
      className="absolute inset-0 bg-dot-grid opacity-70"
      style={{
        maskImage: "radial-gradient(ellipse 80% 70% at 50% 45%, black 35%, transparent 100%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 80% 70% at 50% 45%, black 35%, transparent 100%)",
      }}
    />

    {/* Animated aurora blobs */}
    <div
      className="absolute -top-24 -left-24 w-96 h-96 bg-purple-300/45 rounded-full mix-blend-multiply filter blur-3xl animate-blob"
    />
    <div
      className="absolute -top-12 -right-24 w-[28rem] h-[28rem] bg-indigo-300/45 rounded-full mix-blend-multiply filter blur-3xl animate-blob"
      style={{ animationDelay: "3s" }}
    />
    <div
      className="absolute -bottom-24 left-1/4 w-96 h-96 bg-fuchsia-300/35 rounded-full mix-blend-multiply filter blur-3xl animate-blob"
      style={{ animationDelay: "6s" }}
    />
    <div
      className="absolute bottom-8 right-1/4 w-72 h-72 bg-sky-300/30 rounded-full mix-blend-multiply filter blur-3xl animate-blob"
      style={{ animationDelay: "9s" }}
    />

    {/* Rotating molecular benzene rings */}
    <motion.div
      animate={{ rotate: 360, y: [0, -14, 0] }}
      transition={{
        rotate: { duration: 48, repeat: Infinity, ease: "linear" },
        y: { duration: 8, repeat: Infinity, ease: "easeInOut" },
      }}
      className="hidden sm:block absolute top-28 left-[4%] w-28 h-28 md:w-36 md:h-36 text-indigo-400/30"
    >
      <BenzeneRing className="w-full h-full" />
    </motion.div>

    <motion.div
      animate={{ rotate: -360, y: [0, 18, 0] }}
      transition={{
        rotate: { duration: 58, repeat: Infinity, ease: "linear" },
        y: { duration: 9, repeat: Infinity, ease: "easeInOut" },
      }}
      className="hidden sm:block absolute bottom-20 left-[10%] w-20 h-20 md:w-24 md:h-24 text-fuchsia-400/30"
    >
      <BenzeneRing className="w-full h-full" />
    </motion.div>

    {/* Orbiting atom graphics */}
    <motion.div
      animate={{ rotate: 360, scale: [1, 1.06, 1] }}
      transition={{
        rotate: { duration: 38, repeat: Infinity, ease: "linear" },
        scale: { duration: 7, repeat: Infinity, ease: "easeInOut" },
      }}
      className="hidden sm:block absolute top-32 right-[5%] w-28 h-28 md:w-40 md:h-40 text-violet-500/25"
    >
      <AtomOrbit className="w-full h-full" />
    </motion.div>

    <motion.div
      animate={{ rotate: -360, y: [0, -16, 0] }}
      transition={{
        rotate: { duration: 44, repeat: Infinity, ease: "linear" },
        y: { duration: 10, repeat: Infinity, ease: "easeInOut" },
      }}
      className="hidden md:block absolute bottom-24 right-[10%] w-24 h-24 text-indigo-500/25"
    >
      <AtomOrbit className="w-full h-full" />
    </motion.div>

    {/* Drifting glowing orbs / electron particles */}
    {floatingParticles.map((p, idx) => (
      <motion.span
        key={idx}
        style={{
          left: p.left,
          top: p.top,
          width: p.size,
          height: p.size,
        }}
        animate={{
          y: [0, -24, 0, 12, 0],
          x: [0, 12, -8, 6, 0],
          opacity: [0.35, 0.9, 0.5, 0.85, 0.35],
          scale: [1, 1.25, 0.95, 1.15, 1],
        }}
        transition={{
          duration: p.duration,
          delay: p.delay,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className={`absolute rounded-full ${p.color} shadow-sm`}
      />
    ))}
  </div>
);

export default ChemistryBackdrop;
