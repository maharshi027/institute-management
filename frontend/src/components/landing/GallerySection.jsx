import { useState } from "react";
import { motion } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import classroomMain from "../../assets/coaching/classsroom.jpeg";
import classroom1 from "../../assets/coaching/classroom1.jpeg";
import classroom2 from "../../assets/coaching/classroom2.jpeg";
import classroom3 from "../../assets/coaching/classroom3.jpeg";
import ChemistryBackdrop from "./ChemistryBackdrop";

const images = [
  { src: classroomMain, alt: "Main Chemistry Classroom Session" },
  { src: classroom1, alt: "Interactive Lecture Batch" },
  { src: classroom2, alt: "Student Group" },
  { src: classroom3, alt: "Classroom Environment" },
];

const GallerySection = () => {
  const [selected, setSelected] = useState(null);

  return (
    <section id="gallery" className="relative overflow-hidden py-20 sm:py-24 px-4 sm:px-6 bg-white">
      <ChemistryBackdrop variant="light" section="gallery" />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-12">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full mb-3">
            Campus Life
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight mb-3">
            Our Classroom
          </h2>
          <p className="text-muted-foreground max-w-xl">
            A glimpse inside our focused, interactive learning environment at
            Dinesh Chemistry Classes.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {images.map((img, i) => (
            <motion.button
              type="button"
              key={img.alt}
              onClick={() => setSelected(img)}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.35 }}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-indigo-100 bg-slate-100 shadow-sm hover:shadow-xl transition-all"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-indigo-950/0 group-hover:bg-indigo-950/40 transition-colors flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 transition-opacity w-10 h-10 rounded-full bg-white/90 text-indigo-700 flex items-center justify-center shadow-lg">
                  <ZoomIn size={18} />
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
            alt={selected.alt}
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[85vh] rounded-2xl shadow-2xl object-contain"
          />
        </div>
      )}
    </section>
  );
};

export default GallerySection;
