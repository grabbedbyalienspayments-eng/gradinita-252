import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AnnouncementTicker from './components/AnnouncementTicker';
import AboutSection from './components/AboutSection';
import FeaturesSection from './components/FeaturesSection';
import ScheduleSection from './components/ScheduleSection';
import ActivitiesSection from './components/ActivitiesSection';
import CentresSection from './components/CentresSection';
import GallerySection from './components/GallerySection';
import InscrieriSection from './components/InscrieriSection';
import FAQSection from './components/FAQSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function Home() {
  return (
    <main style={{ background: '#FAFAF6' }}>
      <Navbar />
      <HeroSection />
      <AnnouncementTicker />
      <AboutSection />
      <FeaturesSection />
      <ScheduleSection />
      <ActivitiesSection />
      <CentresSection />
      <GallerySection />
      <InscrieriSection />
      <FAQSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
