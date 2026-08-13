import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Stay from '../components/Stay';
import Experience from '../components/Experience';
import Amenities from '../components/Amenities';
import Gallery from '../components/Gallery';
import Reviews from '../components/Reviews';
import Location from '../components/Location';
import Contact from '../components/Contact';
import BookingCTA from '../components/BookingCTA';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';

export default function Home() {
  return (
    <div className="min-h-screen bg-cream text-forest-dark selection:bg-gold/30 selection:text-forest-dark">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Stay />
        <Experience />
        <Amenities />
        <Gallery />
        <Reviews />
        <Location />
        <Contact />
        <BookingCTA />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
