import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, FlaskConical, LayoutDashboard, LogIn } from "lucide-react";
import OpeningHours from "./OpeningHours";

const navLinks = [
  { href: "#features", label: "Why Us" },
  { href: "#results", label: "Results" },
  { href: "#about", label: "About" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const isLoggedIn = Boolean(localStorage.getItem("token"));

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <OpeningHours />
      <nav className="w-full bg-white/85 backdrop-blur-lg border-b border-indigo-100/80 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-2.5 group"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-indigo-500/25 group-hover:scale-105 transition-transform">
              <FlaskConical size={19} />
            </span>
            <div className="leading-tight">
              <span className="block text-base sm:text-lg font-extrabold tracking-tight text-foreground">
                Dinesh Chemistry
              </span>
              <span className="block text-[10px] font-semibold uppercase tracking-widest text-indigo-600">
                Classes &amp; Portal
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-7 items-center">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-muted-foreground hover:text-indigo-600 transition-colors"
              >
                {item.label}
              </a>
            ))}

            {isLoggedIn ? (
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-violet-600 to-indigo-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-md shadow-indigo-500/25 hover:opacity-95 hover:scale-[1.02] transition-all"
              >
                <LayoutDashboard size={16} />
                Dashboard
              </Link>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  to="/signup"
                  className="text-sm font-semibold text-indigo-700 hover:text-indigo-900 transition-colors"
                >
                  Register
                </Link>
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-violet-600 to-indigo-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-md shadow-indigo-500/25 hover:opacity-95 hover:scale-[1.02] transition-all"
                >
                  <LogIn size={16} />
                  Portal Login
                </Link>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg text-foreground hover:bg-indigo-50 transition-colors"
            aria-label="Toggle menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {open && (
          <div className="md:hidden border-t border-indigo-100 bg-white px-5 py-4 space-y-3 shadow-xl">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block py-2 text-sm font-medium text-foreground/80 hover:text-indigo-600"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2 border-t border-indigo-100 flex flex-col gap-2.5">
              {isLoggedIn ? (
                <Link
                  to="/dashboard"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-violet-600 to-indigo-600 text-white px-5 py-3 rounded-xl text-sm font-semibold shadow-md"
                >
                  <LayoutDashboard size={16} />
                  Go to Dashboard
                </Link>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setOpen(false)}
                    className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-violet-600 to-indigo-600 text-white px-5 py-3 rounded-xl text-sm font-semibold shadow-md"
                  >
                    <LogIn size={16} />
                    Portal Login
                  </Link>
                  <Link
                    to="/signup"
                    onClick={() => setOpen(false)}
                    className="text-center py-2.5 rounded-xl border border-indigo-200 text-sm font-semibold text-indigo-700 hover:bg-indigo-50"
                  >
                    Create Institute Account
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
