import { motion } from "framer-motion";
import { Award } from "lucide-react";

const highSchoolStudents = [
  {
    name: "Alok Niranjan",
    score: "91%",
    roll: "2256272990",
    img: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=200&h=200&auto=format&fit=crop",
  },
  {
    name: "Mamta Kushwaha",
    score: "91%",
    roll: "2256277949",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&h=200&auto=format&fit=crop",
  },
  {
    name: "Harsh Kumar Tiwari",
    score: "91%",
    roll: "22562779571",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&h=200&auto=format&fit=crop",
  },
];

const intermediateStudents = [
  {
    name: "Sanjna Rajpoot",
    score: "97%",
    roll: "1251359782",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&h=200&auto=format&fit=crop",
  },
  {
    name: "Samriddhi Tiwari",
    score: "95%",
    roll: "1251359781",
    img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&h=200&auto=format&fit=crop",
  },
  {
    name: "Satyam",
    score: "94%",
    roll: "1251358498",
    img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&h=200&auto=format&fit=crop",
  },
  {
    name: "Ashutosh Awasthi",
    score: "93%",
    roll: "1251351693",
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&h=200&auto=format&fit=crop",
  },
];

const StudentGrid = ({ title, subtitle, students, colsClass }) => (
  <div className="mb-14 last:mb-0">
    <div className="flex items-center gap-2.5 mb-6">
      <Award className="text-fuchsia-600 shrink-0" size={22} />
      <div>
        <h3 className="text-xl sm:text-2xl font-bold text-foreground">
          {title}
        </h3>
        <p className="text-xs sm:text-sm text-muted-foreground">{subtitle}</p>
      </div>
    </div>

    <div className={`grid grid-cols-1 ${colsClass} gap-5`}>
      {students.map((s, i) => (
        <motion.div
          key={s.roll}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.06, duration: 0.35 }}
          whileHover={{ y: -4 }}
          className="bg-white p-6 rounded-2xl border border-indigo-100 shadow-sm hover:shadow-lg transition-all flex items-center gap-4"
        >
          <img
            src={s.img}
            alt={s.name}
            loading="lazy"
            className="w-16 h-16 rounded-full object-cover ring-2 ring-indigo-100 shrink-0"
          />
          <div className="min-w-0">
            <h4 className="font-bold text-foreground truncate">{s.name}</h4>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-violet-600 to-fuchsia-600">
                {s.score}
              </span>
              <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider truncate">
                Roll {s.roll}
              </span>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);

const ResultsGrid = () => (
  <section id="results" className="relative overflow-hidden py-20 sm:py-24 px-4 sm:px-6 bg-surface">
    <div className="pointer-events-none absolute top-10 left-1/4 w-80 h-80 bg-violet-200/40 rounded-full blur-3xl animate-blob" />
    <div
      className="pointer-events-none absolute bottom-10 right-1/4 w-80 h-80 bg-pink-200/35 rounded-full blur-3xl animate-blob"
      style={{ animationDelay: "4s" }}
    />
    <div className="max-w-7xl mx-auto relative z-10">
      <div className="mb-12">
        <span className="inline-block text-xs font-bold uppercase tracking-widest text-fuchsia-600 bg-fuchsia-50 px-3 py-1 rounded-full mb-3">
          Hall of Fame
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
          Chemistry Toppers (UP Board)
        </h2>
        <p className="text-muted-foreground mt-2 max-w-xl">
          Consistent, verified results delivered by our dedicated classroom
          batches year after year.
        </p>
      </div>

      <StudentGrid
        title="Intermediate (Class 12)"
        subtitle="Highest Chemistry scores in board examinations"
        students={intermediateStudents}
        colsClass="sm:grid-cols-2 lg:grid-cols-4"
      />

      <StudentGrid
        title="High School (Class 10)"
        subtitle="Strong science foundation scorers"
        students={highSchoolStudents}
        colsClass="sm:grid-cols-2 lg:grid-cols-3"
      />
    </div>
  </section>
);

export default ResultsGrid;
