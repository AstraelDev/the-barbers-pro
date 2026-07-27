import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY } from '../data';
import { Image as ImageIcon, Maximize2, X, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'shop' | 'cut' | 'vibe'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filters = [
    { id: 'all', label: 'Tout voir' },
    { id: 'shop', label: 'Le Salon' },
    { id: 'cut', label: 'Nos Réalisations' },
    { id: 'vibe', label: 'Détails & Ambiance' }
  ];

  const filteredItems = GALLERY.filter(item => 
    activeFilter === 'all' ? true : item.category === activeFilter
  );

  const openLightbox = (id: string) => {
    const idx = GALLERY.findIndex(item => item.id === id);
    if (idx !== -1) {
      setLightboxIndex(idx);
    }
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex(lightboxIndex === 0 ? GALLERY.length - 1 : lightboxIndex - 1);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex(lightboxIndex === GALLERY.length - 1 ? 0 : lightboxIndex + 1);
  };

  return (
    <section id="gallery" className="py-24 bg-charcoal-900/30 border-t border-charcoal-900 relative">
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-80 h-80 rounded-full bg-gold-400/[0.01] blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-semibold tracking-[0.3em] text-gold-400 uppercase">Immersion Visuelle</span>
          <h2 className="text-3xl md:text-5xl font-serif text-white tracking-wide">
            Découvrez l'atmosphère <span className="italic text-gold-400 font-normal">pro</span>
          </h2>
          <div className="w-12 h-px bg-gold-400/50 mx-auto" />
          <p className="text-white/60 font-light text-sm md:text-base leading-relaxed">
            Pénétrez virtuellement dans notre atelier au look vintage et industriel. Un cadre d'exception conçu pour votre confort et votre détente.
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          {filters.map(f => (
            <button
              key={f.id}
              onClick={() => setActiveFilter(f.id as any)}
              className={`px-5 py-2.5 rounded-sm text-xs font-display font-bold uppercase tracking-widest transition-all duration-300 cursor-pointer focus:outline-none ${
                activeFilter === f.id
                  ? 'bg-gold-400 text-[#0a0a0a]'
                  : 'text-white/60 bg-transparent border border-white/10 hover:text-white hover:bg-white/[0.02]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Portfolio grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                key={item.id}
                onClick={() => openLightbox(item.id)}
                className="group relative aspect-[4/3] rounded-sm overflow-hidden border border-white/10 hover:border-gold-400/30 cursor-pointer shadow-lg transition-colors"
              >
                {/* Image */}
                <img
                  src={item.url}
                  alt={item.alt}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 brightness-95"
                  referrerPolicy="no-referrer"
                />

                {/* Cover gradient on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/90 via-charcoal-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-left pointer-events-none" />

                {/* Floating details shown on hover */}
                <div className="absolute inset-x-5 bottom-5 flex justify-between items-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 pointer-events-none">
                  <div>
                    <span className="text-[10px] font-mono uppercase text-gold-400 font-bold block">{item.category}</span>
                    <span className="text-sm font-semibold text-white block mt-0.5">{item.alt}</span>
                  </div>
                  <div className="w-8 h-8 rounded-sm bg-gold-400 text-[#0a0a0a] flex items-center justify-center shadow-md">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeLightbox}
              className="fixed inset-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-md flex flex-col items-center justify-center p-4"
            >
              <button 
                onClick={closeLightbox}
                className="absolute top-4 right-4 w-11 h-11 rounded-sm bg-[#0a0a0a] border border-white/10 hover:bg-white/5 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative max-w-4xl w-full aspect-[4/3] flex items-center justify-center select-none" onClick={e => e.stopPropagation()}>
                {/* Previous Button */}
                <button
                  onClick={handlePrev}
                  className="absolute left-2 md:-left-16 w-11 h-11 rounded-sm bg-[#0a0a0a]/60 border border-white/10 hover:bg-white/5 text-white flex items-center justify-center z-10 cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                {/* Current Image */}
                <motion.img
                  key={lightboxIndex}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  src={GALLERY[lightboxIndex].url}
                  alt={GALLERY[lightboxIndex].alt}
                  className="w-full max-h-[80vh] object-contain rounded-sm shadow-2xl border border-white/10"
                  referrerPolicy="no-referrer"
                />

                {/* Next Button */}
                <button
                  onClick={handleNext}
                  className="absolute right-2 md:-right-16 w-11 h-11 rounded-sm bg-[#0a0a0a]/60 border border-white/10 hover:bg-white/5 text-white flex items-center justify-center z-10 cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Lightbox Caption */}
              <div className="mt-4 text-center space-y-1 select-none max-w-md">
                <span className="text-xs font-mono text-gold-400 uppercase tracking-widest font-bold">
                  {GALLERY[lightboxIndex].category} • {lightboxIndex + 1} / {GALLERY.length}
                </span>
                <p className="text-sm text-white/60">{GALLERY[lightboxIndex].alt}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
