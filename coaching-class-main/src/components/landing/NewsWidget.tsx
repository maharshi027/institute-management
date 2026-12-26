import { useState } from "react";
import { X, Calendar, Bell } from "lucide-react";

// Mock data for news updates
const newsItems = [
  { date: "10 Aug", text: "Holiday on Monday due to local festival." },
  { date: "05 Aug", text: "Admissions for new batch starting next week." },
  { date: "01 Aug", text: "Chemistry test for Class 12th on Sunday." },
  { date: "25 Jul", text: "Special doubt clearing session announced." },
  { date: "20 Jul", text: "New study materials available at front desk." },
];

const NewsWidget = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [mobileNotificationDismissed, setMobileNotificationDismissed] = useState(false);
  
  const latestNews = newsItems[0]; // Get the first (latest) news item

  if (!isVisible) return null;

  return (
    <>
      {/* Mobile Header Notification - Only visible on mobile */}
      {!mobileNotificationDismissed && (
        <div className="md:hidden fixed top-0 left-0 right-0 bg-gradient-to-r from-violet-600 to-indigo-600 text-white p-4 shadow-lg z-[99] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 flex-1">
            <Bell className="w-5 h-5 flex-shrink-0 animate-pulse" />
            <div className="flex-1">
              <p className="text-sm font-semibold">📢 Latest Update</p>
              <p className="text-xs text-white/90 line-clamp-1">{latestNews.text}</p>
            </div>
          </div>
          <button 
            onClick={() => setMobileNotificationDismissed(true)}
            className="flex-shrink-0 hover:bg-white/20 p-2 rounded-full transition-colors"
            aria-label="Dismiss"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Desktop Popup Box - Only visible on desktop */}
      <div className="hidden md:flex fixed bottom-6 right-6 w-80 max-w-[calc(100vw-3rem)] h-96 bg-slate-800/95 backdrop-blur border border-slate-600 rounded-xl shadow-2xl flex-col overflow-hidden z-[100]">
        {/* Header */}
        <div className="bg-gradient-to-r from-violet-600 to-indigo-600 text-white p-4 flex items-center justify-between shrink-0 shadow-md z-10">
          <h3 className="font-bold text-base tracking-wide flex items-center gap-2 text-white">
            📢 Latest Updates
          </h3>
          <button onClick={() => setIsVisible(false)} className="hover:bg-white/20 p-1 rounded-full transition-colors" aria-label="Dismiss">
            <X className="w-4 h-4" />
          </button>
        </div>
        
        {/* Scrolling Content */}
        <div className="flex-1 overflow-hidden relative p-4 bg-slate-800/95">
          {/* We use a mask to fade out the top and bottom edges nicely */}
          <div className="absolute inset-0 pointer-events-none z-10 bg-gradient-to-b from-slate-800 via-transparent to-slate-800 h-full" style={{ maskImage: 'linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)' }}></div>
          
          <div 
            className={`absolute left-4 right-4 flex flex-col gap-4 py-8 ${isPaused ? '' : 'animate-marquee-up'}`}
            onClick={() => setIsPaused(!isPaused)}
          >
            {/* Duplicate the list for endless effect */}
            {[...newsItems, ...newsItems].map((item, i) => (
              <div key={i} className="flex gap-3 items-start border-b border-indigo-200/20 pb-3 last:border-0 relative z-20 cursor-pointer hover:bg-slate-700/50 p-2 rounded transition-colors">
                <div className="flex flex-col items-center justify-center bg-indigo-600/30 text-indigo-200 rounded-lg p-2 min-w-[3.5rem] shrink-0 shadow-sm border border-indigo-500/30">
                  <Calendar className="w-3 h-3 mb-1 opacity-70" />
                  <span className="text-[10px] font-bold uppercase leading-tight text-center">
                    {item.date.split(' ')[0]}<br/>{item.date.split(' ')[1]}
                  </span>
                </div>
                <p className="text-sm text-slate-100 leading-snug pt-1">{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        <style>{`
          @keyframes marquee-up {
            0% { transform: translateY(100%); }
            100% { transform: translateY(-100%); }
          }
          .animate-marquee-up {
            animation: marquee-up 20s linear infinite;
          }
        `}</style>
      </div>
    </>
  );
};

export default NewsWidget;
