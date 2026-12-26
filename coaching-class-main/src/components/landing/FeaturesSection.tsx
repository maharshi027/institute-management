import { motion } from "framer-motion";
import { BookOpen, Target, Users, Award, Clock, Laptop } from "lucide-react";

const features = [
  {
    icon: <Target className="w-6 h-6 text-indigo-600" />,
    title: "Result-Oriented Approach",
    description: "Our teaching methodology is specifically designed to help students maximize their scores in board and competitive exams."
  },
  {
    icon: <Users className="w-6 h-6 text-violet-600" />,
    title: "Experienced Teachers",
    description: "Learn from highly experienced teachers who have a proven track record of producing top-rankers."
  },
  {
    icon: <BookOpen className="w-6 h-6 text-pink-600" />,
    title: "Comprehensive Material",
    description: "Get access to thoroughly researched study materials, assignments, and mock test papers."
  },
 
  {
    icon: <Clock className="w-6 h-6 text-emerald-600" />,
    title: "Regular Doubt Solving",
    description: "Dedicated doubt-clearing sessions to ensure no student is left behind with their academic queries."
  },
  {
    icon: <Award className="w-6 h-6 text-yellow-600" />,
    title: "Performance Tracking",
    description: "Regular tests and detailed performance analysis reports to track progress effectively."
  }
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 px-6 bg-slate-50 dark:bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-violet-600 to-indigo-600 mb-4"
          >
            Why Choose Us?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
          >
            We provide everything you need to excel in your academic journey and achieve your dream career.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-card p-8 rounded-2xl shadow-sm border border-indigo-50 dark:border-indigo-900/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
