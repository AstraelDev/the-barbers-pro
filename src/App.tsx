import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import BeforeAfter from './components/BeforeAfter';
import Team from './components/Team';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState('services');

  // Track scroll position to update active navigation item
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200; // Offset for header height

      const sections = ['services', 'before-after', 'team', 'gallery', 'reviews', 'faq'];
      
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle section click from navigation
  const handleSectionClick = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      const headerOffset = 90;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveSection(sectionId);
    }
  };

  return (
    <div className="bg-charcoal-950 min-h-screen text-charcoal-100 selection:bg-gold-500 selection:text-charcoal-950 font-sans">
      
      {/* Absolute top grid background lines */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(197,168,128,0.03),rgba(255,255,255,0))]" />
      
      {/* Main Header Component */}
      <Header 
        onSectionClick={handleSectionClick} 
        activeSection={activeSection} 
      />

      {/* Main Sections */}
      <main className="relative">
        <Hero 
          onExploreClick={() => handleSectionClick('services')} 
        />
        
        <Services />
        
        <BeforeAfter />
        
        <Team />
        
        <Gallery />
        
        <Reviews />
        
        <FAQ />
      </main>

      {/* Footer component */}
      <Footer />

    </div>
  );
}
