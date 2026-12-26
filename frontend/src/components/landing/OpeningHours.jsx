import { Clock, Sparkles } from "lucide-react";

const OpeningHours = () => (
  <div className="w-full bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-600 text-white py-2 px-4">
    <div className="max-w-7xl mx-auto flex items-center justify-center gap-x-4 gap-y-1 flex-wrap text-xs sm:text-sm font-medium">
      <span className="inline-flex items-center gap-1.5">
        <Clock size={14} className="shrink-0 opacity-90" />
        Open: Mon – Sat | 9:00 AM – 7:00 PM
      </span>
      <span className="hidden sm:inline opacity-50">•</span>
      <span className="inline-flex items-center gap-1.5 text-yellow-200 font-semibold">
        <Sparkles size={14} className="shrink-0" />
        Admissions Open 2026–27
      </span>
    </div>
  </div>
);

export default OpeningHours;
