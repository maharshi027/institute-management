import { useState } from "react";
import { motion } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import poster from "../../assets/coaching/poster.jpeg";
import poster1 from "../../assets/coaching/poster1.jpeg";
import poster2 from "../../assets/coaching/poster2.jpeg";
import ChemistryBackdrop from "./ChemistryBackdrop";

const posterImages = [
  { id: 1, src: poster, caption: "Board Result Highlights" },
  { id: 2, src: poster1, caption: "Topper Achievement Poster" },
  { id: 3, src: poster2, caption: "Admissions & Batch Poster" },
];

const TestimonialsSection = () => {
  const [selected, setSelected] = useState(null);

  return (
    <section id="testimonials" className="relative overflow-hidden py-20 sm:py-24 px-4 sm:px-6 bg-surface">
      <ChemistryBackdrop variant="light" section="testimonials" />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-12">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-fuchsia-600 bg-fuchsia-50 px-3 py-1 rounded-full mb-3">
            Wall of Pride
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight mb-3">
            Student Success Stories
          </h2>
          <p className="text-muted-foreground max-w-xl">
            Official result highlights and admission posters celebrating our
            achievers. Click any poster to view it full-size.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {posterImages.map((item, index) => (
            <motion.button
              type="button"
              key={item.id}
              onClick={() => setSelected(item)}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.35 }}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-white border border-indigo-100 shadow-sm hover:shadow-xl transition-all text-left p-3 sm:p-4 flex items-center justify-center"
            >
              <img
                src={item.src}
                alt={item.caption}
                loading="lazy"
                className="w-full h-full object-contain rounded-xl group-hover:scale-[1.03] transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-4 pointer-events-none">
                <span className="text-white font-semibold text-sm">
                  {item.caption}
                </span>
                <span className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm text-white flex items-center justify-center">
                  <ZoomIn size={16} />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-[100] bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <button
            type="button"
            onClick={() => setSelected(null)}
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
            aria-label="Close preview"
          >
            <X size={22} />
          </button>
          <img
            src={selected.src}
            alt={selected.caption}
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[85vh] rounded-2xl shadow-2xl object-contain"
          />
        </div>
      )}
    </section>
  );
};

export default TestimonialsSection;
