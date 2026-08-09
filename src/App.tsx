import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import StatsBar from "./components/StatsBar";
import AboutSection from "./components/AboutSection";
import ServicesSection from "./components/ServicesSection";
import GallerySection from "./components/GallerySection";
import ExperienceSection from "./components/ExperienceSection";
import SalonExperience from "./components/SalonExperience";
import AboutNicky from "./components/AboutNicky";
import TestimonialsSection from "./components/TestimonialsSection";
import BookingCTA from "./components/BookingCTA";
import LocationSection from "./components/LocationSection";
import HoursSection from "./components/HoursSection";
import FAQSection from "./components/FAQSection";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

export default function App() {
  return (
    <div className="relative min-h-screen bg-background font-sans overflow-x-hidden selection:bg-blush selection:text-espresso">
      {/* 1. Header Navigation Bar */}
      <Navbar />

      {/* 2. Hero Interactive Layout */}
      <Hero />

      {/* 3. Social Proof Stats Ribbon */}
      <StatsBar />

      {/* 4. Emotional About Section ("Tu Momento") */}
      <AboutSection />

      {/* 5. Clean Services Grid */}
      <ServicesSection />

      {/* 6. Portfolio Asymmetric Masonry Grid */}
      <GallerySection />

      {/* 7. Dedicated Experience Claim Section ("7 Años") */}
      <ExperienceSection />

      {/* 8. 4-Pillar Salon Experience block */}
      <SalonExperience />

      {/* 9. Human "Nicky" behind-the-details overview */}
      <AboutNicky />

      {/* 10. Real Testimonials Slider Section */}
      <TestimonialsSection />

      {/* 11. Conversion Booking CTA block */}
      <BookingCTA />

      {/* 12. Location & Maps Navigation Block */}
      <LocationSection />

      {/* 13. Dynamic Horarios section with verified information */}
      <HoursSection />

      {/* 14. Responsive FAQ Accordion component */}
      <FAQSection />

      {/* 15. Editorial Brand Footer */}
      <Footer />

      {/* 16. Floating Sticky Contact Trigger for Mobile / Desktop */}
      <WhatsAppButton />
    </div>
  );
}
