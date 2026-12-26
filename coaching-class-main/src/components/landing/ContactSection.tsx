import { useState } from "react";
import axios from "axios";
import { MapPin, Phone, Mail, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    batch: "",
    message: ""
  });
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/send-admission-inquiry`,
        formData
      );

      if (response.data.success) {
        toast({
          title: "Success!",
          description: response.data.message,
        });
        
        // Reset form
        setFormData({
          name: "",
          email: "",
          phone: "",
          batch: "",
          message: ""
        });
      }
    } catch (error: any) {
      console.error("Error sending inquiry:", error);
      toast({
        title: "Error",
        description: error.response?.data?.message || "Failed to send your inquiry. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="py-12 bg-primary text-primary-foreground overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-extrabold mb-8 tracking-tight">Register for Admission.</h2>
          <div className="space-y-6">
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center shrink-0">
                <MapPin size={20} />
              </div>
              <p className="text-primary-foreground/70">New Market, Ramkatha Marg,<br />Mahoba, 210427</p>
            </div>
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center shrink-0">
                <Phone size={20} />
              </div>
              <p className="text-primary-foreground/70">+91 88878 63958</p>
            </div>
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center shrink-0">
                <Mail size={20} />
              </div>
              <p className="text-primary-foreground/70">admissions@dineshchemistry.in</p>
            </div>
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-primary-foreground/5 p-8 rounded-3xl border border-primary-foreground/10 backdrop-blur-sm"
          onSubmit={handleSubmit}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="Name"
              className="bg-white/20 border border-white/30 rounded-xl p-4 text-primary-foreground placeholder:text-primary-foreground/60 focus:ring-2 focus:ring-white focus:bg-white/30 outline-none transition-all"
            />
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              className="bg-white/20 border border-white/30 rounded-xl p-4 text-primary-foreground placeholder:text-primary-foreground/60 focus:ring-2 focus:ring-white focus:bg-white/30 outline-none transition-all"
            />
          </div>
          <input
            type="tel"
            name="phone"
            required
            value={formData.phone}
            onChange={handleChange}
            placeholder="Phone Number"
            className="w-full bg-white/20 border border-white/30 rounded-xl p-4 text-primary-foreground placeholder:text-primary-foreground/60 focus:ring-2 focus:ring-white focus:bg-white/30 outline-none transition-all mb-4"
          />
          <select
            name="batch"
            required
            value={formData.batch}
            onChange={handleChange}
            className="w-full bg-white/20 border border-white/30 rounded-xl p-4 text-primary-foreground placeholder:text-primary-foreground/60 focus:ring-2 focus:ring-white focus:bg-white/30 outline-none transition-all mb-4 appearance-none cursor-pointer"
          >
            <option value="" disabled className="text-gray-900">Which batch do you want admission in?</option>
            <option value="Class 11th" className="text-gray-900">Class 11th</option>
            <option value="Class 12th" className="text-gray-900">Class 12th</option>
            <option value="Drop Year / Repeaters" className="text-gray-900">Drop Year / Repeaters</option>
            <option value="Foundation (9th & 10th)" className="text-gray-900">Foundation (9th & 10th)</option>
          </select>
          <textarea
            name="message"
            required
            value={formData.message}
            onChange={handleChange}
            placeholder="Additional Message"
            rows={4}
            className="w-full bg-white/20 border border-white/30 rounded-xl p-4 text-primary-foreground placeholder:text-primary-foreground/60 focus:ring-2 focus:ring-white focus:bg-white/30 outline-none transition-all mb-4 resize-none"
          />
          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full bg-accent text-accent-foreground font-bold py-4 rounded-xl hover:opacity-90 transition-opacity duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                Sending...
              </>
            ) : (
              "Send Message for Admission"
            )}
          </button>
        </motion.form>
      </div>
    </section>
  );
};

export default ContactSection;
