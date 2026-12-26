import { useState } from "react";
import { X, Bell } from "lucide-react";

const AnnouncementBanner = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-3 text-white relative z-[60] shadow-md border-b border-indigo-700">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-sm sm:text-base font-medium">
          <Bell className="w-5 h-5 animate-bounce shrink-0 text-yellow-300" />
          <span>
            <strong className="font-bold text-yellow-300">LATEST NEWS:</strong> Early Registration for 2026-27 are now officially open. Register early for special holiday batches! 
          </span>
        </div>
        <button
          onClick={() => setIsVisible(false)}
          className="text-white/80 hover:text-white hover:bg-white/20 p-1 rounded-full transition-colors shrink-0"
          aria-label="Dismiss banner"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default AnnouncementBanner;
