import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import HeroSection from './components/HeroSection';
import StorySection from './components/StorySection';
import ExperienceSection from './components/ExperienceSection';
import MenuSection from './components/MenuSection';
import WineSection from './components/WineSection';
import SpacesSection from './components/SpacesSection';
import ReservationSection from './components/ReservationSection';
import LocationSection from './components/LocationSection';

export default function Home() {
  return (
    <main className="min-h-screen bg-background-50 overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <StorySection />
      <ExperienceSection />
      <MenuSection />
      <WineSection />
      <SpacesSection />
      <ReservationSection />
      <LocationSection />
      <Footer />
    </main>
  );
}