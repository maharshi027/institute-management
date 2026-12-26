import { Link } from "react-router-dom";
import { FlaskConical } from "lucide-react";

const Footer = () => {
  const isLoggedIn = Boolean(localStorage.getItem("token"));

  return (
    <footer className="py-8 border-t border-indigo-100 bg-white px-4 sm:px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-3">
          <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center text-white">
            <FlaskConical size={18} />
          </span>
          <div>
            <span className="block text-base font-extrabold tracking-tight text-foreground">
              Dinesh Chemistry Classes
            </span>
            <span className="text-muted-foreground text-xs">
              &copy; {new Date().getFullYear()} All rights reserved.
            </span>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-6 text-sm">
          <a
            href="#features"
            className="text-muted-foreground hover:text-indigo-600 transition-colors"
          >
            Why Us
          </a>
          <a
            href="#results"
            className="text-muted-foreground hover:text-indigo-600 transition-colors"
          >
            Results
          </a>
          <a
            href="#about"
            className="text-muted-foreground hover:text-indigo-600 transition-colors"
          >
            About
          </a>
          <a
            href="#gallery"
            className="text-muted-foreground hover:text-indigo-600 transition-colors"
          >
            Gallery
          </a>
          <a
            href="#contact"
            className="text-muted-foreground hover:text-indigo-600 transition-colors"
          >
            Contact
          </a>
          <Link
            to={isLoggedIn ? "/dashboard" : "/login"}
            className="font-semibold text-indigo-600 hover:text-indigo-800 transition-colors"
          >
            {isLoggedIn ? "Dashboard" : "Portal Login"}
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
