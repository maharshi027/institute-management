import { motion } from "framer-motion";

const highSchoolStudents = [
  { name: "Alok Niranjan", score: "91%", roll: "2256272990", img: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=200&h=200&auto=format&fit=crop" },
  { name: "Mamta Kushwaha", score: "91%", roll: "2256277949", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&h=200&auto=format&fit=crop" },
  { name: "Harsh Kumar Tiwari", score: "91%", roll: "22562779571", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&h=200&auto=format&fit=crop" },
];

const intermediateStudents = [
  { name: "Sanjna Rajpoot", score: "97%", roll: "1251359782", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&h=200&auto=format&fit=crop" },
  { name: "samriddhi Tiwari", score: "95%", roll: "1251359781", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&h=200&auto=format&fit=crop" },
  { name: "Satyam", score: "94%", roll: "1251358498", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&h=200&auto=format&fit=crop" },
  { name: "Ashutosh Awasthi", score: "93", roll: "1251351693", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&h=200&auto=format&fit=crop" },
];

const StudentGrid = ({ title, students }) => (
  <div className="mb-16">
    <h3 className="text-2xl font-bold text-accent mb-6">{title}</h3>

    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-6">
      {students.map((s, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.05, duration: 0.4 }}
          whileHover={{ y: -5 }}
          className="bg-card p-6 rounded-2xl border border-border shadow-sm"
        >
          <img
            src={s.img}
            alt={s.name}
            className="w-16 h-16 rounded-full mb-4 object-cover grayscale hover:grayscale-0 transition-all duration-500"
          />

          <h3 className="font-bold text-foreground">{s.name}</h3>

          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl font-black text-accent">
              {s.score}
            </span>
            <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
              {s.roll}
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);

const ResultsGrid = () => (
  <section id="results" className="py-24 bg-surface">
    <div className="max-w-7xl mx-auto px-6">
      
      {/* Main Heading */}
      <div className="mb-12">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
          Chemistry Toppers (UP Board)
        </h2>
        <p className="text-muted-foreground mt-2">
          Outstanding results from our Chemistry coaching classes.
        </p>
      </div>

      {/* Class 10 Section */}
      <StudentGrid title="High School (Class 10)" students={highSchoolStudents} />

      {/* Class 12 Section */}
      <StudentGrid title="Intermediate (Class 12)" students={intermediateStudents} />

    </div>
  </section>
);

export default ResultsGrid;