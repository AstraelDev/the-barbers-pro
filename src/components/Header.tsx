import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Scissors, Calendar, Menu, X, Phone, Clock, MapPin } from 'lucide-react';

interface HeaderProps {
  onSectionClick: (sectionId: string) => void;
  activeSection: string;
}

export default function Header({ onSectionClick, activeSection }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'services', label: 'Prestations' },
    { id: 'before-after', label: 'Avant/Après' },
    { id: 'team', label: 'L\'Équipe' },
    { id: 'gallery', label: 'Le Salon' },
    { id: 'reviews', label: 'Avis' },
    { id: 'faq', label: 'Questions' },
  ];

  const handleNavClick = (id: string) => {
    setIsMobileMenuOpen(false);
    onSectionClick(id);
  };

  return (
    <>
      {/* Top micro-bar */}
      <div className="bg-charcoal-950 text-charcoal-400 text-xs py-2 border-b border-charcoal-900/50 hidden md:block z-50 relative">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <span className="flex items-center space-x-1">
              <MapPin className="w-3.5 h-3.5 text-gold-400" />
              <span>15 Rue de la Clef, Vieux-Lille</span>
            </span>
            <span className="flex items-center space-x-1">
              <Clock className="w-3.5 h-3.5 text-gold-400" />
              <span>Lun-Sam: 9h - 20h (Nocturne Jeu: 21h)</span>
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <a href="tel:0320405060" className="flex items-center space-x-1 hover:text-gold-400 transition-colors">
              <Phone className="w-3.5 h-3.5 text-gold-400" />
              <span>03 20 40 50 60</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <header
        className={`fixed top-0 md:top-8 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-charcoal-950/90 backdrop-blur-md border-b border-charcoal-900 shadow-xl py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex justify-between items-center">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center space-x-3 group focus:outline-none"
            id="logo-btn"
          >
            <div className="w-10 h-10 rounded-sm border border-gold-400/40 flex items-center justify-center shadow-md bg-[#0a0a0a] group-hover:border-gold-300 transition-all duration-300">
              <Scissors className="w-5 h-5 text-gold-400 transform -rotate-45" />
            </div>
            <div className="text-left flex flex-col">
              <span className="font-serif text-lg md:text-xl tracking-widest uppercase text-gold-400 block leading-none font-semibold">
                THE BARBER'S PRO
              </span>
              <span className="text-[8px] uppercase tracking-[0.25em] text-white/40 mt-1 block">
                Maîtres Coiffeurs & Barbier
              </span>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-1 bg-charcoal-900/50 p-1.5 rounded-sm border border-white/10">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-4 py-2 rounded-sm font-display font-bold text-xs uppercase tracking-widest transition-all duration-300 focus:outline-none cursor-pointer ${
                  activeSection === item.id
                    ? 'text-charcoal-950'
                    : 'text-white/60 hover:text-gold-400'
                }`}
              >
                {activeSection === item.id && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute inset-0 bg-gold-400 rounded-sm"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex items-center space-x-4 lg:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="w-10 h-10 flex items-center justify-center rounded-sm bg-charcoal-900 border border-white/10 text-white active:scale-95 focus:outline-none"
              id="hamburger-btn"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[64px] z-30 lg:hidden glass-panel-heavy border-b border-charcoal-900 shadow-2xl"
          >
            <div className="px-6 py-8 flex flex-col space-y-4">
              {navItems.map((item, index) => (
                <motion.button
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left py-3 px-4 rounded-sm font-display text-sm font-bold uppercase tracking-widest transition-all ${
                    activeSection === item.id
                      ? 'bg-gold-400/10 text-gold-400 border-l-4 border-gold-400 pl-3'
                      : 'text-charcoal-300 hover:text-white hover:bg-charcoal-900/50'
                  }`}
                >
                  {item.label}
                </motion.button>
              ))}
              <div className="pt-4 border-t border-charcoal-900 flex flex-col space-y-4">
                <div className="flex items-center space-x-3 text-sm text-charcoal-400 px-4">
                  <MapPin className="w-4 h-4 text-gold-400 shrink-0" />
                  <span>15 Rue de la Clef, Vieux-Lille</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-charcoal-400 px-4">
                  <Clock className="w-4 h-4 text-gold-400 shrink-0" />
                  <span>Lun-Sam: 9h - 20h (Nocturne Jeu: 21h)</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-charcoal-400 px-4">
                  <Phone className="w-4 h-4 text-gold-400 shrink-0" />
                  <a href="tel:0320405060" className="hover:text-gold-400 transition-colors">
                    03 20 40 50 60
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
