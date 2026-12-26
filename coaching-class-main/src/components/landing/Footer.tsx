const APP_URL = "https://institute-management-027.vercel.app/";

const Footer = () => (
  <footer className="py-3 border-t border-border px-6">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
      <div className="flex flex-col items-center md:items-start gap-2">
        <span className="text-lg font-extrabold tracking-tighter text-foreground">Dinesh Chemistry Classes</span>
        <span className="text-muted-foreground text-sm">&copy; 2026 All rights reserved.</span>
      </div>
      <div className="flex flex-wrap justify-center gap-8">
        <a href="#results" className="text-muted-foreground hover:text-foreground text-sm transition-colors duration-200">Results</a>
        <a href="#about" className="text-muted-foreground hover:text-foreground text-sm transition-colors duration-200">About</a>
        <a href="#gallery" className="text-muted-foreground hover:text-foreground text-sm transition-colors duration-200">Gallery</a>
        <a href="#contact" className="text-muted-foreground hover:text-foreground text-sm transition-colors duration-200">Contact</a>
        <a
          href={APP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-foreground font-bold text-sm underline underline-offset-4"
        >
          Made with ❤️ by Harshit.
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
