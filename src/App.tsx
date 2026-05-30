import { useState, useCallback } from 'react';
import LoadingScreen from './components/LoadingScreen';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import WhyChooseUs from './components/WhyChooseUs';
import ProjectsSection from './components/ProjectsSection';
import StatsSection from './components/StatsSection';
import BeforeAfterGallery from './components/BeforeAfterGallery';
import ProcessSection from './components/ProcessSection';
import MaterialsSection from './components/MaterialsSection';
import CostEstimator from './components/CostEstimator';
import Testimonials from './components/Testimonials';
import FAQSection from './components/FAQSection';
import ServiceAreas from './components/ServiceAreas';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);

  const handleLoadingComplete = useCallback(() => {
    setLoading(false);
  }, []);

  return (
    <>
      {loading && <LoadingScreen onComplete={handleLoadingComplete} />}
      <div className={`transition-opacity duration-700 ${loading ? 'opacity-0' : 'opacity-100'}`}>
        <Header />
        <main>
          <HeroSection />
          <AboutSection />
          <ServicesSection />
          <WhyChooseUs />
          <StatsSection />
          <ProjectsSection />
          <BeforeAfterGallery />
          <ProcessSection />
          <MaterialsSection />
          <CostEstimator />
          <Testimonials />
          <FAQSection />
          <ServiceAreas />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </>
  );
}
