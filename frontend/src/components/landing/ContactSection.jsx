import { useState } from "react";
import axios from "axios";
import { MapPin, Phone, Mail, Loader2, Send, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import ChemistryBackdrop from "./ChemistryBackdrop";

const INQUIRY_BASE_URL =
  import.meta.env.VITE_INQUIRY_API_URL ||
  import.meta.env.VITE_API_URL ||
  import.meta.env.VITE_REACT_BACKEND_URL ||
  "http://localhost:5000";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    batch: "",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await axios.post(
        `${INQUIRY_BASE_URL}/api/send-admission-inquiry`,
        formData,
        { timeout: 15000 }
      );

      if (response.data?.success) {
        toast.success(
          response.data.message || "Admission inquiry sent successfully!"
        );
        setFormData({
          name: "",
          email: "",
          phone: "",
          batch: "",
          message: "",
        });
      } else {
        toast.error(
          response.data?.message || "Could not submit your inquiry right now."
        );
      }
    } catch (error) {
      console.error("Error sending inquiry:", error);
      toast.error(
        error.response?.data?.message ||
          "Inquiry service is unavailable right now. Please call or WhatsApp us directly."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative pt-28 pb-20 px-4 sm:px-6 bg-transparent text-white overflow-hidden"
    >
      {/* Smooth curved top transition blending seamlessly from the light canvas */}
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="pointer-events-none absolute top-0 left-0 w-full h-16 sm:h-24 text-violet-700"
        aria-hidden="true"
      >
        <path
          d="M0,64 C320,120 720,0 1120,64 C1280,90 1380,76 1440,52 L1440,120 L0,120 Z"
          fill="currentColor"
        />
      </svg>
      <div className="pointer-events-none absolute inset-x-0 top-16 sm:top-24 bottom-0 bg-gradient-to-b from-violet-700 via-indigo-800 to-indigo-950" />
      <div className="pointer-events-none absolute inset-x-0 top-16 sm:top-24 bottom-0 overflow-hidden">
        <ChemistryBackdrop variant="dark" section="contact" />
      </div>
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 relative z-10 items-start">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-indigo-200 bg-white/10 px-3 py-1 rounded-full mb-4">
            Admissions 2026–27
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4 tracking-tight">
            Register for Admission.
          </h2>
          <p className="text-indigo-100/90 mb-8 max-w-md leading-relaxed">
            Have questions about batch timings, syllabus, or fees? Send us an
            inquiry or reach out directly by phone.
          </p>

          <div className="space-y-5 mb-8">
            <div className="flex gap-4 items-start">
              <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                <MapPin size={20} />
              </div>
              <div>
                <div className="font-semibold text-sm text-white">Location</div>
                <p className="text-indigo-100/80 text-sm">
                  New Market, Ramkatha Marg, Mahoba, 210427
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                <Phone size={20} />
              </div>
              <div>
                <div className="font-semibold text-sm text-white">Phone</div>
                <a
                  href="tel:+918887863958"
                  className="text-indigo-100/80 hover:text-white text-sm transition-colors"
                >
                  +91 88878 63958
                </a>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                <Mail size={20} />
              </div>
              <div>
                <div className="font-semibold text-sm text-white">Email</div>
                <a
                  href="mailto:admissions@dineshchemistry.in"
                  className="text-indigo-100/80 hover:text-white text-sm transition-colors"
                >
                  admissions@dineshchemistry.in
                </a>
              </div>
            </div>
          </div>

          <a
            href="https://wa.me/918887863958"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-sm shadow-lg transition-colors"
          >
            <MessageCircle size={18} />
            Chat on WhatsApp
          </a>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-white text-foreground p-6 sm:p-8 rounded-3xl shadow-2xl space-y-4"
          onSubmit={handleSubmit}
        >
          <h3 className="text-xl font-bold text-foreground mb-1">
            Admission Inquiry Form
          </h3>
          <p className="text-xs text-muted-foreground mb-4">
            We usually respond within 24 hours.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="Full Name"
              className="w-full rounded-xl border border-indigo-200 bg-slate-50 px-4 py-3 text-sm text-foreground placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
            />
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="Email Address"
              className="w-full rounded-xl border border-indigo-200 bg-slate-50 px-4 py-3 text-sm text-foreground placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
            />
          </div>

          <input
            type="tel"
            name="phone"
            required
            value={formData.phone}
            onChange={handleChange}
            placeholder="Phone Number"
            className="w-full rounded-xl border border-indigo-200 bg-slate-50 px-4 py-3 text-sm text-foreground placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
          />

          <select
            name="batch"
            required
            value={formData.batch}
            onChange={handleChange}
            className="w-full rounded-xl border border-indigo-200 bg-slate-50 px-4 py-3 text-sm text-foreground focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 outline-none transition-all cursor-pointer"
          >
            <option value="" disabled>
              Select batch for admission
            </option>
            <option value="Class 11th">Class 11th</option>
            <option value="Class 12th">Class 12th</option>
            <option value="Drop Year / Repeaters">Drop Year / Repeaters</option>
            <option value="Foundation (9th & 10th)">
              Foundation (9th &amp; 10th)
            </option>
          </select>

          <textarea
            name="message"
            required
            value={formData.message}
            onChange={handleChange}
            placeholder="Your message or preferred batch timing"
            rows={4}
            className="w-full rounded-xl border border-indigo-200 bg-slate-50 px-4 py-3 text-sm text-foreground placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 outline-none transition-all resize-none"
          />

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold py-3.5 rounded-xl hover:opacity-95 shadow-lg shadow-indigo-500/25 transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Sending Inquiry...
              </>
            ) : (
              <>
                <Send size={17} />
                Send Admission Inquiry
              </>
            )}
          </button>
        </motion.form>
      </div>
    </section>
  );
};

export default ContactSection;
