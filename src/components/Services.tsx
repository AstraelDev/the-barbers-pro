import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Service } from '../types';
import { SERVICES } from '../data';
import { Scissors, Clock, Star, Calendar } from 'lucide-react';

interface ServicesProps {
}

export default function Services({}: ServicesProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | 'cheveux' | 'barbe' | 'forfait' | 'soin'>('all');

  const categories = [
    { id: 'all', label: 'Toutes les Prestations' },
    { id: 'cheveux', label: 'Coupes Cheveux' },
    { id: 'barbe', label: 'Taille Barbe' },
    { id: 'forfait', label: 'Forfaits Signatures' },
    { id: 'soin', label: 'Soins & Bien-être' },
  ];

  const filteredServices = SERVICES.filter(service => 
    activeCategory === 'all' ? true : service.category === activeCategory
  );

  return (
    <section id="services" className="py-24 bg-charcoal-950 border-t border-charcoal-900 relative">
      
      {/* Decorative Blur */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-gold-900/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-semibold tracking-[0.3em] text-gold-400 uppercase">Nos Prestations & Tarifs</span>
          <h2 className="text-3xl md:text-5xl font-serif text-white tracking-wide">
            Prenez soin de votre <span className="italic text-gold-400 font-normal">apparence</span>
          </h2>
          <div className="w-12 h-px bg-gold-400/50 mx-auto" />
          <p className="text-white/60 font-light text-sm md:text-base leading-relaxed">
            Des rituels de rasage d'exception aux coupes de cheveux les plus tendances. Choisissez l'excellence pour vos cheveux et votre barbe.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id as any)}
              className={`relative px-5 py-2.5 rounded-sm font-display font-bold text-xs tracking-widest uppercase transition-all duration-300 cursor-pointer focus:outline-none ${
                activeCategory === category.id
                  ? 'text-charcoal-950'
                  : 'text-white/60 bg-transparent border border-white/10 hover:text-white hover:bg-white/[0.03]'
              }`}
            >
              {activeCategory === category.id && (
                <motion.div
                  layoutId="activeCategoryTab"
                  className="absolute inset-0 bg-gold-400 rounded-sm"
                  transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                />
              )}
              <span className="relative z-10">{category.label}</span>
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service) => {
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  key={service.id}
                  className="glass-panel p-6 rounded-sm flex flex-col justify-between transition-all duration-300 group hover:border-gold-400/20 hover:shadow-lg hover:shadow-gold-500/[0.02]"
                >
                  <div className="space-y-3">
                    <div className="flex justify-between items-start gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <h3 className="font-serif text-lg md:text-xl text-white group-hover:text-gold-300 transition-colors">
                            {service.name}
                          </h3>
                          {service.popular && (
                            <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-sm bg-gold-400/10 text-gold-400 text-[9px] font-mono font-bold uppercase tracking-wider">
                              <Star className="w-2.5 h-2.5 fill-current" />
                              <span>Populaire</span>
                            </span>
                          )}
                        </div>
                        <div className="flex items-center space-x-3 text-xs text-white/40 font-mono">
                          <span className="flex items-center space-x-1">
                            <Clock className="w-3.5 h-3.5 text-gold-400" />
                            <span>{service.duration} min</span>
                          </span>
                          <span>•</span>
                          <span className="uppercase text-gold-500/80 font-bold">{service.category}</span>
                        </div>
                      </div>
                      
                      {/* Price Tag */}
                      <span className="font-serif font-extrabold text-xl md:text-2xl text-gold-300">
                        {service.price}€
                      </span>
                    </div>

                    <p className="text-sm text-white/60 font-light leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
