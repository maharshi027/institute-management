import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import ResultsGrid from "@/components/landing/ResultsGrid";
import AboutSection from "@/components/landing/AboutSection";
import GallerySection from "@/components/landing/GallerySection";
import ContactSection from "@/components/landing/ContactSection";
import Footer from "@/components/landing/Footer";

const Index = () => (
  <div className="min-h-screen bg-background font-sans antialiased text-foreground">
    <Navbar />
    <HeroSection />
    <ResultsGrid />
    <AboutSection />
    <GallerySection />
    <ContactSection />
    <Footer />
  </div>
);

export default Index;
