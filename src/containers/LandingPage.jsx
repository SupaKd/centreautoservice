import Hero from '../components/Hero';
import Services from '../components/Services';
import Stats from '../components/Stats';
import WhyUs from '../components/WhyUs';
import Gallery from '../components/Gallery';
import Brands from '../components/Brands';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function LandingPage() {
  return (
    <div className="landing-page">
      <Hero />
      <Services />
      <Stats />
      <WhyUs />
      <Gallery />
      <Brands />
      <Contact />
      <Footer />
    </div>
  );
}