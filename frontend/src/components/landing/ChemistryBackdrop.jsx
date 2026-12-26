import { motion } from "framer-motion";

const floatingParticles = [
  { left: "6%", top: "20%", size: 10, delay: 0, duration: 7 },
  { left: "14%", top: "68%", size: 14, delay: 1.2, duration: 9 },
  { left: "24%", top: "30%", size: 8, delay: 0.6, duration: 8 },
  { left: "36%", top: "82%", size: 12, delay: 1.8, duration: 10 },
  { left: "62%", top: "18%", size: 9, delay: 0.9, duration: 7.5 },
  { left: "74%", top: "74%", size: 15, delay: 1.5, duration: 9.5 },
  { left: "86%", top: "26%", size: 11, delay: 0.3, duration: 8.5 },
  { left: "92%", top: "60%", size: 8, delay: 2.1, duration: 7.2 },
  { left: "48%", top: "14%", size: 7, delay: 1.1, duration: 6.8 },
  { left: "80%", top: "86%", size: 10, delay: 0.4, duration: 8.2 },
];

const formulaSets = {
  hero: [
    { text: "C₆H₆", left: "16%", top: "24%", rotate: -10, delay: 0 },
    { text: "H₂O", left: "78%", top: "36%", rotate: 12, delay: 1.1 },
    { text: "H₂SO₄", left: "18%", top: "74%", rotate: 8, delay: 0.5 },
    { text: "CH₄", left: "82%", top: "72%", rotate: -14, delay: 1.7 },
    { text: "CO₂", left: "42%", top: "16%", rotate: 6, delay: 0.8 },
  ],
  features: [
    { text: "NaCl", left: "5%", top: "18%", rotate: -8, delay: 0.2 },
    { text: "NH₃", left: "88%", top: "20%", rotate: 10, delay: 1.0 },
    { text: "PV = nRT", left: "4%", top: "78%", rotate: 6, delay: 0.6 },
    { text: "C₂H₅OH", left: "84%", top: "80%", rotate: -9, delay: 1.5 },
    { text: "O₂", left: "52%", top: "10%", rotate: -5, delay: 1.2 },
  ],
  results: [
    { text: "pH = 7", left: "6%", top: "16%", rotate: -7, delay: 0.3 },
    { text: "E = mc²", left: "86%", top: "18%", rotate: 8, delay: 1.1 },
    { text: "KMnO₄", left: "5%", top: "82%", rotate: 9, delay: 0.7 },
    { text: "ΔH < 0", left: "85%", top: "78%", rotate: -10, delay: 1.4 },
    { text: "Fe²⁺", left: "48%", top: "88%", rotate: 4, delay: 0.9 },
  ],
  about: [
    { text: "CaCO₃", left: "4%", top: "22%", rotate: -9, delay: 0.1 },
    { text: "HCl", left: "88%", top: "24%", rotate: 11, delay: 0.9 },
    { text: "AgNO₃", left: "6%", top: "76%", rotate: 7, delay: 1.3 },
    { text: "ΔG = ΔH - TΔS", left: "78%", top: "84%", rotate: -5, delay: 0.6 },
  ],
  testimonials: [
    { text: "C₆H₁₂O₆", left: "4%", top: "16%", rotate: -6, delay: 0.4 },
    { text: "N₂", left: "90%", top: "20%", rotate: 12, delay: 1.1 },
    { text: "NaOH", left: "5%", top: "84%", rotate: 8, delay: 0.8 },
    { text: "CH₃COOH", left: "82%", top: "82%", rotate: -7, delay: 1.6 },
  ],
  gallery: [
    { text: "HNO₃", left: "5%", top: "18%", rotate: -10, delay: 0.2 },
    { text: "MgSO₄", left: "86%", top: "18%", rotate: 9, delay: 1.0 },
    { text: "K₂Cr₂O₇", left: "4%", top: "82%", rotate: 7, delay: 1.4 },
    { text: "SO₄²⁻", left: "88%", top: "80%", rotate: -11, delay: 0.6 },
  ],
  contact: [
    { text: "C₆H₆", left: "5%", top: "16%", rotate: -8, delay: 0.3 },
    { text: "H₂O", left: "88%", top: "14%", rotate: 10, delay: 1.0 },
    { text: "NH₃", left: "42%", top: "86%", rotate: -6, delay: 0.7 },
    { text: "CO₂", left: "84%", top: "84%", rotate: 9, delay: 1.5 },
    { text: "CH₄", left: "8%", top: "82%", rotate: 11, delay: 1.2 },
  ],
  auth: [
    { text: "C₆H₆", left: "6%", top: "18%", rotate: -10, delay: 0.2 },
    { text: "H₂SO₄", left: "86%", top: "16%", rotate: 9, delay: 1.0 },
    { text: "NaCl", left: "4%", top: "80%", rotate: 7, delay: 0.6 },
    { text: "NH₃", left: "88%", top: "82%", rotate: -8, delay: 1.4 },
    { text: "pH = 7", left: "48%", top: "8%", rotate: -4, delay: 1.1 },
    { text: "H₂O", left: "46%", top: "90%", rotate: 5, delay: 0.8 },
  ],
};

const BenzeneRing = ({ className }) => (
  <svg viewBox="0 0 100 100" fill="none" className={className} aria-hidden="true">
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
  <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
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

const BondChain = ({ className }) => (
  <svg viewBox="0 0 160 80" fill="none" className={className} aria-hidden="true">
    {/* Covalent single & double bond structure */}
    <line x1="20" y1="50" x2="55" y2="25" stroke="currentColor" strokeWidth="2.4" />
    <line x1="55" y1="25" x2="95" y2="50" stroke="currentColor" strokeWidth="2.4" />
    <line x1="57" y1="19" x2="97" y2="44" stroke="currentColor" strokeWidth="2" />
    <line x1="95" y1="50" x2="135" y2="25" stroke="currentColor" strokeWidth="2.4" />
    <line x1="95" y1="50" x2="95" y2="72" stroke="currentColor" strokeWidth="2" />
    <circle cx="20" cy="50" r="6" fill="currentColor" />
    <circle cx="55" cy="25" r="7" fill="currentColor" />
    <circle cx="95" cy="50" r="7" fill="currentColor" />
    <circle cx="135" cy="25" r="6" fill="currentColor" />
    <circle cx="95" cy="72" r="4.5" fill="currentColor" />
  </svg>
);

const ChemistryBackdrop = ({ variant = "light", section = "hero" }) => {
  const isDark = variant === "dark";
  const formulas = formulaSets[section] || formulaSets.features;

  const ringPrimary = isDark ? "text-white/25" : "text-indigo-500/25";
  const ringSecondary = isDark ? "text-fuchsia-200/25" : "text-fuchsia-500/25";
  const atomColor = isDark ? "text-indigo-100/25" : "text-violet-500/25";
  const bondColor = isDark ? "text-sky-200/25" : "text-indigo-500/25";
  const formulaClass = isDark
    ? "text-white/30 bg-white/10 border-white/20"
    : "text-indigo-700/45 bg-indigo-50/70 border-indigo-200/60";
  const particleColors = isDark
    ? ["bg-white/35", "bg-fuchsia-200/40", "bg-sky-200/40", "bg-amber-200/40"]
    : ["bg-violet-400/45", "bg-indigo-400/40", "bg-fuchsia-400/45", "bg-sky-400/40"];

  const blobA = isDark
    ? "bg-fuchsia-400/25"
    : "bg-purple-300/35 mix-blend-multiply";
  const blobB = isDark
    ? "bg-sky-400/20"
    : "bg-indigo-300/35 mix-blend-multiply";
  const blobC = isDark
    ? "bg-violet-400/25"
    : "bg-fuchsia-300/25 mix-blend-multiply";

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-visible"
      aria-hidden="true"
    >
      {/* Only show inner dot grid on dark/auth backdrops so light landing shares one continuous grid */}
      {isDark || section === "auth" ? (
        <div
          className={`absolute inset-0 bg-dot-grid ${isDark ? "opacity-25 invert" : "opacity-55"}`}
          style={{
            maskImage:
              "radial-gradient(ellipse 85% 75% at 50% 50%, black 25%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 75% at 50% 50%, black 25%, transparent 100%)",
          }}
        />
      ) : null}

      {/* Drifting aurora blobs — softer & wider so they cross section boundaries seamlessly */}
      <div className={`absolute -top-24 -left-24 w-96 h-96 rounded-full filter blur-3xl animate-blob ${blobA}`} />
      <div
        className={`absolute -bottom-24 -right-24 w-[28rem] h-[28rem] rounded-full filter blur-3xl animate-blob ${blobB}`}
        style={{ animationDelay: "3.5s" }}
      />
      <div
        className={`absolute top-1/3 left-1/3 w-80 h-80 rounded-full filter blur-3xl animate-blob ${blobC}`}
        style={{ animationDelay: "7s" }}
      />

      {/* Rotating benzene ring (top-left) */}
      <motion.div
        animate={{ rotate: 360, y: [0, -14, 0] }}
        transition={{
          rotate: { duration: 48, repeat: Infinity, ease: "linear" },
          y: { duration: 8, repeat: Infinity, ease: "easeInOut" },
        }}
        className={`hidden sm:block absolute top-14 left-[3%] w-24 h-24 md:w-32 md:h-32 ${ringPrimary}`}
      >
        <BenzeneRing className="w-full h-full" />
      </motion.div>

      {/* Rotating benzene ring (bottom-right) */}
      <motion.div
        animate={{ rotate: -360, y: [0, 16, 0] }}
        transition={{
          rotate: { duration: 56, repeat: Infinity, ease: "linear" },
          y: { duration: 9, repeat: Infinity, ease: "easeInOut" },
        }}
        className={`hidden sm:block absolute bottom-12 right-[4%] w-20 h-20 md:w-28 md:h-28 ${ringSecondary}`}
      >
        <BenzeneRing className="w-full h-full" />
      </motion.div>

      {/* Orbiting atom (top-right) */}
      <motion.div
        animate={{ rotate: 360, scale: [1, 1.07, 1] }}
        transition={{
          rotate: { duration: 38, repeat: Infinity, ease: "linear" },
          scale: { duration: 7, repeat: Infinity, ease: "easeInOut" },
        }}
        className={`hidden sm:block absolute top-16 right-[5%] w-24 h-24 md:w-32 md:h-32 ${atomColor}`}
      >
        <AtomOrbit className="w-full h-full" />
      </motion.div>

      {/* Animated covalent bond chain (bottom-left) */}
      <motion.div
        animate={{ y: [0, -12, 0], x: [0, 10, 0], rotate: [-4, 4, -4] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className={`hidden md:block absolute bottom-14 left-[8%] w-36 h-20 ${bondColor}`}
      >
        <BondChain className="w-full h-full" />
      </motion.div>

      {/* Secondary covalent bond chain (mid-right) */}
      <motion.div
        animate={{ y: [0, 10, 0], x: [0, -8, 0], rotate: [12, 4, 12] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        className={`hidden lg:block absolute top-1/2 right-[2%] w-32 h-16 ${bondColor}`}
      >
        <BondChain className="w-full h-full" />
      </motion.div>

      {/* Floating chemical formula pills */}
      {formulas.map((f, idx) => (
        <motion.span
          key={`${section}-${f.text}-${idx}`}
          style={{ left: f.left, top: f.top }}
          initial={{ opacity: 0.35, rotate: f.rotate }}
          animate={{
            y: [0, -14, 0, 10, 0],
            x: [0, 8, -6, 0],
            rotate: [f.rotate, f.rotate + 5, f.rotate - 4, f.rotate],
            opacity: [0.45, 0.9, 0.55, 0.85, 0.45],
          }}
          transition={{
            duration: 9 + (idx % 3) * 1.5,
            delay: f.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className={`hidden sm:inline-flex absolute items-center px-2.5 py-1 rounded-full border backdrop-blur-sm font-mono font-bold text-xs tracking-wide select-none ${formulaClass}`}
        >
          {f.text}
        </motion.span>
      ))}

      {/* Drifting glowing electron orbs */}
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
            y: [0, -22, 0, 12, 0],
            x: [0, 10, -8, 6, 0],
            opacity: [0.3, 0.85, 0.45, 0.8, 0.3],
            scale: [1, 1.2, 0.95, 1.15, 1],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className={`absolute rounded-full ${particleColors[idx % particleColors.length]}`}
        />
      ))}
    </div>
  );
};

export default ChemistryBackdrop;
