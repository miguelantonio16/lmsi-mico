import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import PhilippineMap from "@/components/PhilippineMap";
import ClientsCarousel from "@/components/ClientsCarousel";
import ReviewsCarousel from "@/components/ReviewsCarousel";
import InquireSection from "@/components/InquireSection";
import Footer from "@/components/Footer";

const Index = () => (
  <div className="min-h-screen bg-background">
    <Header />
    <HeroSection />
    <AboutSection />
    <ServicesSection />
    <PhilippineMap />
    <ClientsCarousel />
    <ReviewsCarousel />
    <InquireSection />
    <Footer />
  </div>
);

export default Index;
