import { motion } from "framer-motion";
import poster from "../../assets/poster.jpeg";
import poster1 from "../../assets/poster1.jpeg";
import poster2 from "../../assets/poster2.jpeg";

const posterImages = [
  { id: 1, src: poster },
  { id: 2, src: poster1 },
  { id: 3, src: poster2 }
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight mb-4">
          Student Success Stories
        </h2>
        <p className="text-muted-foreground mb-12 max-w-xl">
          A glimpse into our achievers and their success journey with us.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {posterImages.map((poster, index) => (
            <motion.div
              key={poster.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.4 }}
              className="relative aspect-[4/3] rounded-2xl overflow-hidden group"
            >
              <img
                src={poster.src}
                alt={`Student Success Poster ${index + 1}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/30 transition-colors duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
