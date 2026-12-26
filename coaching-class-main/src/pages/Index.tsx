import Navbar from "@/components/landing/Navbar";
import OpeningHours from "@/components/landing/OpeningHours";
import HeroSection from "@/components/landing/HeroSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import ResultsGrid from "@/components/landing/ResultsGrid";
import AboutSection from "@/components/landing/AboutSection";
import TestimonialsSection from "@/components/landing/TestimonialsSection";
import GallerySection from "@/components/landing/GallerySection";
import ContactSection from "@/components/landing/ContactSection";
import Footer from "@/components/landing/Footer";

const Index = () => (
  <div className="min-h-screen bg-background font-sans antialiased text-foreground">
    <OpeningHours />
    <Navbar />
    <HeroSection />
    <FeaturesSection />
    <ResultsGrid />
    <AboutSection />
    <TestimonialsSection />
    <GallerySection />
    <ContactSection />
    <Footer />
  </div>
);

export default Index;
