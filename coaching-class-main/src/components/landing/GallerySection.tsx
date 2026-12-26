import { motion } from "framer-motion";
import classsroom from "../../assets/classsroom.jpeg";
import classroom1 from "../../assets/classroom1.jpeg";
import classroom2 from "../../assets/classroom2.jpeg";
import poster1 from "../../assets/poster1.jpeg";
import poster2 from "../../assets/poster2.jpeg";
import poster3 from "../../assets/poster.jpeg";

const images = [
  { src: classsroom, alt: "Classroom" },
  { src: classroom1, alt: "Classroom" },
  { src: classroom2, alt: "student group" },
  { src: poster1, alt: "Poster Result" },
  { src: poster2, alt: "Poster for Admission" },
  { src: poster3, alt: "Results" },
];

const GallerySection = () => (
  <section id="gallery" className="py-24 bg-surface">
    <div className="max-w-7xl mx-auto px-6">
      <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight mb-4">Our Classroom</h2>
      <p className="text-muted-foreground mb-12 max-w-xl">A glimpse into our world-class facilities and vibrant campus life.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {images.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.4 }}
            className="relative aspect-[4/3] rounded-2xl group p-2"
          >
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/30 transition-colors duration-300" />
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default GallerySection;
