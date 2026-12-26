import { motion } from "framer-motion";
import { Users, BookOpen, Award } from "lucide-react";

const AboutSection = () => (
  <section id="about" className="py-24 px-6">
    <div className="max-w-7xl mx-auto">

      <div className="grid md:grid-cols-2 gap-16 items-center mb-20">

        {/* Left: Teacher Image (Square) */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          <img
            src="/assets/self.jpeg"
            alt="Chemistry Teacher"
            className="w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 object-cover rounded-2xl shadow-xl border-2 border-accent hover:scale-105 transition-transform duration-300"          />
        </motion.div>

        {/* Right: Content Only */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-extrabold text-foreground mb-6 tracking-tight">
            Meet Your Chemistry Expert
          </h2>

          <h3 className="text-2xl font-bold text-foreground mb-2">
            Dinesh Kumar Gupta
          </h3>

          <p className="text-accent font-semibold mb-4">
            M.Sc (Chemistry)
          </p>

          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            Best Chemistry classes for UP Board students (Class 10 & 12).
            Known for simplifying complex concepts, strong exam strategy,
            and producing consistent toppers every year.
          </p>

        
          <div className="grid grid-cols-2 gap-6 text-sm">
            <div>
              <h4 className="font-semibold text-foreground">Experience</h4>
              <p className="text-muted-foreground">10+ Years Teaching</p>
            </div>

            <div>
              <h4 className="font-semibold text-foreground">Specialization</h4>
              <p className="text-muted-foreground">Organic & Physical Chemistry</p>
            </div>

            <div>
              <h4 className="font-semibold text-foreground">Boards</h4>
              <p className="text-muted-foreground">UP Board (10th & 12th)</p>
            </div>

            <div>
              <h4 className="font-semibold text-foreground">Teaching Style</h4>
              <p className="text-muted-foreground">Concept + Practice Focus</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {[
          { icon: Users, label: "Students Enrolled", value: "250+" },
          { icon: Award, label: "Top District Ranks", value: "10+" },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
            className="text-center p-6 rounded-2xl border border-border bg-card"
          >
            <stat.icon size={24} className="mx-auto mb-3 text-accent" />
            <div className="text-3xl font-black text-foreground">
              {stat.value}
            </div>
            <div className="text-sm text-muted-foreground mt-1">
              {stat.label}
            </div>
          </motion.div>
        ))}
      </div>

    </div>
  </section>
);

export default AboutSection;