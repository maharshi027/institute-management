import { useState } from "react";
import { Menu, X } from "lucide-react";

const APP_URL = "https://institute-management-027.vercel.app/";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed w-full z-40 bg-background/80 backdrop-blur-md border-b border-border shadow-sm flex flex-col md:top-9 top-10">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between w-full">
        <span className="text-xl font-extrabold tracking-tighter text-foreground">
          Dinesh Chemistry Classes
        </span>

        {/* Desktop */}
        <div className="hidden md:flex gap-8 items-center">
          <a href="#results" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200">Results</a>
          <a href="#about" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200">About</a>
          <a href="#gallery" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200">Gallery</a>
          <a href="#contact" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200">Contact</a>
          <a
            href={APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary text-primary-foreground px-5 py-2 rounded-full text-sm font-semibold shadow-md shadow-indigo-500/20 hover:opacity-90 transition-opacity duration-200"
          >
            Portal Login
          </a>
        </div>

        <button onClick={() => setOpen(!open)} className="md:hidden text-foreground">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-border bg-background px-6 py-4 space-y-4 shadow-lg pb-6">
          <a href="#results" onClick={() => setOpen(false)} className="block text-sm font-medium text-muted-foreground">Results</a>
          <a href="#about" onClick={() => setOpen(false)} className="block text-sm font-medium text-muted-foreground">About</a>
          <a href="#gallery" onClick={() => setOpen(false)} className="block text-sm font-medium text-muted-foreground">Gallery</a>
          <a href="#contact" onClick={() => setOpen(false)} className="block text-sm font-medium text-muted-foreground">Contact</a>
          <a href={APP_URL} target="_blank" rel="noopener noreferrer" className="block bg-primary text-primary-foreground text-center px-5 py-3 rounded-full text-sm font-semibold shadow-md">
            Portal Login
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
