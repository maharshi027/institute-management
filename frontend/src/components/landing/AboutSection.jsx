import { motion } from "framer-motion";
import { Users, Award, Clock, GraduationCap } from "lucide-react";
import teacherImg from "../../assets/coaching/self.jpeg";

const stats = [
  { icon: Users, label: "Students Enrolled", value: "250+" },
  { icon: Award, label: "Top District Ranks", value: "10+" },
  { icon: Clock, label: "Years Teaching", value: "10+" },
  { icon: GraduationCap, label: "Peak Board Score", value: "97%" },
];

const infoItems = [
  { title: "Experience", value: "10+ Years Teaching" },
  { title: "Specialization", value: "Organic & Physical Chemistry" },
  { title: "Boards", value: "UP Board (10th & 12th)" },
  { title: "Teaching Style", value: "Concept + Practice Focus" },
];

const AboutSection = () => (
  <section id="about" className="relative overflow-hidden py-20 sm:py-24 px-4 sm:px-6 bg-white">
    <div className="pointer-events-none absolute top-1/3 -left-24 w-72 h-72 bg-indigo-100/60 rounded-full blur-3xl animate-blob" />
    <div
      className="pointer-events-none absolute bottom-10 -right-24 w-72 h-72 bg-purple-100/60 rounded-full blur-3xl animate-blob"
      style={{ animationDelay: "5s" }}
    />
    <div className="max-w-7xl mx-auto relative z-10">
      <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex justify-center"
        >
          <div className="relative">
            <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-violet-500/20 via-indigo-500/20 to-fuchsia-500/20 blur-xl" />
            <img
              src={teacherImg}
              alt="Dinesh Kumar Gupta - Chemistry Teacher"
              className="relative w-64 h-64 sm:w-80 sm:h-80 object-cover rounded-3xl shadow-xl border-4 border-white"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full mb-3">
            Meet Your Mentor
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-4 tracking-tight">
            Dinesh Kumar Gupta
          </h2>
          <p className="text-fuchsia-600 font-bold mb-4">M.Sc. (Chemistry)</p>
          <p className="text-base sm:text-lg text-muted-foreground mb-8 leading-relaxed">
            Trusted Chemistry coaching for UP Board students (Class 10 &amp; 12).
            Known for breaking down tough reactions into simple concepts,
            sharpening exam strategy, and mentoring consistent toppers every
            year.
          </p>

          <div className="grid grid-cols-2 gap-4">
            {infoItems.map((item) => (
              <div
                key={item.title}
                className="p-4 rounded-xl bg-slate-50 border border-indigo-100/80"
              >
                <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                  {item.title}
                </h4>
                <p className="text-sm font-semibold text-foreground mt-1">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.35 }}
              className="text-center p-6 rounded-2xl border border-indigo-100 bg-slate-50/60 hover:bg-white hover:shadow-md transition-all"
            >
              <Icon size={24} className="mx-auto mb-3 text-indigo-600" />
              <div className="text-3xl font-black text-foreground">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground mt-1">
                {stat.label}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);

export default AboutSection;
