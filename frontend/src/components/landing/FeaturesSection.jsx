import { motion } from "framer-motion";
import {
  BookOpen,
  Target,
  Users,
  Award,
  Clock,
  LayoutDashboard,
} from "lucide-react";

const features = [
  {
    icon: Target,
    tint: "bg-indigo-50 text-indigo-600",
    title: "Result-Oriented Approach",
    description:
      "Structured teaching designed specifically to maximize scores in UP Board and competitive Chemistry exams.",
  },
  {
    icon: Users,
    tint: "bg-violet-50 text-violet-600",
    title: "Experienced Faculty",
    description:
      "Learn from Dinesh Kumar Gupta (M.Sc. Chemistry) with over a decade of proven topper mentorship.",
  },
  {
    icon: BookOpen,
    tint: "bg-pink-50 text-pink-600",
    title: "Comprehensive Notes",
    description:
      "Thoroughly curated study materials, reaction sheets, assignments, and full-length mock test papers.",
  },
  {
    icon: Clock,
    tint: "bg-emerald-50 text-emerald-600",
    title: "Dedicated Doubt Solving",
    description:
      "Regular doubt-clearing clinics so every student builds rock-solid fundamentals before exams.",
  },
  {
    icon: Award,
    tint: "bg-amber-50 text-amber-600",
    title: "Performance Tracking",
    description:
      "Frequent chapter tests and detailed score reviews to track progress and close weak spots early.",
  },
  {
    icon: LayoutDashboard,
    tint: "bg-sky-50 text-sky-600",
    title: "Unified Management Portal",
    description:
      "Manage batches, student profiles, fee collections, and payment history right inside the same platform.",
  },
];

const FeaturesSection = () => (
  <section id="features" className="relative overflow-hidden py-20 sm:py-24 px-4 sm:px-6 bg-white">
    <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 bg-indigo-100/70 rounded-full blur-3xl animate-blob" />
    <div
      className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 bg-fuchsia-100/60 rounded-full blur-3xl animate-blob"
      style={{ animationDelay: "5s" }}
    />
    <div className="max-w-7xl mx-auto relative z-10">
      <div className="text-center mb-14">
        <span className="inline-block text-xs font-bold uppercase tracking-widest text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full mb-3">
          Why Choose Us
        </span>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground mb-4"
        >
          Built for Toppers &amp;{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-600 to-indigo-600">
            Smart Institutes
          </span>
        </motion.h2>
        <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto">
          Everything students need to master Chemistry — and everything the
          institute needs to stay organized.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06, duration: 0.4 }}
              className="bg-slate-50/70 p-7 rounded-2xl border border-indigo-100/70 hover:bg-white hover:shadow-xl hover:shadow-indigo-500/5 hover:-translate-y-1 transition-all duration-300"
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${feature.tint}`}
              >
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold mb-2.5 text-foreground">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);

export default FeaturesSection;
