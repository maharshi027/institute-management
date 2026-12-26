import { Link } from "react-router-dom";
import { FlaskConical } from "lucide-react";

const Footer = () => {
  const isLoggedIn = Boolean(localStorage.getItem("token"));

  return (
    <footer className="py-8 bg-indigo-950 text-indigo-100 px-4 sm:px-6 relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-3">
          <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-500 flex items-center justify-center text-white shadow-md">
            <FlaskConical size={18} />
          </span>
          <div>
            <span className="block text-base font-extrabold tracking-tight text-white">
              Dinesh Chemistry Classes
            </span>
            <span className="text-indigo-300/80 text-xs">
              &copy; {new Date().getFullYear()} All rights reserved.
            </span>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-6 text-sm">
          <a
            href="#features"
            className="text-indigo-200/80 hover:text-white transition-colors"
          >
            Why Us
          </a>
          <a
            href="#results"
            className="text-indigo-200/80 hover:text-white transition-colors"
          >
            Results
          </a>
          <a
            href="#about"
            className="text-indigo-200/80 hover:text-white transition-colors"
          >
            About
          </a>
          <a
            href="#gallery"
            className="text-indigo-200/80 hover:text-white transition-colors"
          >
            Gallery
          </a>
          <a
            href="#contact"
            className="text-indigo-200/80 hover:text-white transition-colors"
          >
            Contact
          </a>
          <Link
            to={isLoggedIn ? "/dashboard" : "/login"}
            className="font-semibold text-fuchsia-300 hover:text-white transition-colors"
          >
            {isLoggedIn ? "Dashboard" : "Portal Login"}
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
