import { Clock } from "lucide-react";

const OpeningHours = () => (
  <div className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white py-2 px-6 shadow-md">
    <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 flex-wrap">
      <Clock size={18} className="flex-shrink-0" />
      <span className="text-sm font-semibold">🕐 Open: Monday - Saturday | 9:00 AM - 7:00 PM</span>
    </div>
  </div>
);

export default OpeningHours;
