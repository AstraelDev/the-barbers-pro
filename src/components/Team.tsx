import { motion } from 'motion/react';
import { Barber } from '../types';
import { BARBERS } from '../data';
import { Star, Instagram, Calendar, ShieldCheck } from 'lucide-react';

interface TeamProps {
}

export default function Team({}: TeamProps) {
  return (
    <section id="team" className="py-24 bg-charcoal-950 border-t border-charcoal-900 relative">
      <div className="absolute top-1/3 right-1/4 -translate-y-1/2 w-64 h-64 rounded-full bg-gold-600/[0.02] blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-semibold tracking-[0.3em] text-gold-400 uppercase">Artisans Capillaires</span>
          <h2 className="text-3xl md:text-5xl font-serif text-white tracking-wide">
            Rencontrez nos <span className="italic text-gold-400 font-normal">maîtres barbiers</span>
          </h2>
          <div className="w-12 h-px bg-gold-400/50 mx-auto" />
          <p className="text-white/60 font-light text-sm md:text-base leading-relaxed">
            Chaque membre de notre équipe est un artisan passionné, formé aux techniques les plus exigeantes de la coiffure et du rasage traditionnel.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BARBERS.map((barber, index) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              key={barber.id}
              className="glass-panel p-5 rounded-sm flex flex-col justify-between group hover:border-gold-400/30 hover:shadow-2xl hover:shadow-gold-500/[0.02] transition-all duration-500"
            >
              <div className="space-y-5">
                
                {/* Avatar with gold border and scale effect */}
                <div className="relative aspect-square rounded-sm overflow-hidden border border-white/10 group-hover:border-gold-400/40 transition-colors duration-500">
                  <img
                    src={barber.avatar}
                    alt={barber.name}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 brightness-95"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/20 to-transparent opacity-60 pointer-events-none" />
                  
                  {/* Rating stamp on image */}
                  <div className="absolute top-3 right-3 bg-[#0a0a0a]/90 backdrop-blur-sm border border-gold-400/20 px-2.5 py-1 rounded-sm flex items-center space-x-1 shadow-md">
                    <Star className="w-3 h-3 text-gold-400 fill-current" />
                    <span className="text-xs font-mono font-bold text-white">{barber.rating}</span>
                    <span className="text-[10px] text-white/40">({barber.reviewsCount})</span>
                  </div>
                </div>

                {/* Barber Identity */}
                <div className="space-y-2 text-left">
                  <div className="flex justify-between items-center">
                    <h3 className="font-serif text-xl text-white group-hover:text-gold-300 transition-colors">
                      {barber.name}
                    </h3>
                    <a
                      href={`https://instagram.com/${barber.instagram}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/40 hover:text-gold-400 transition-colors p-1"
                    >
                      <Instagram className="w-4 h-4" />
                    </a>
                  </div>
                  
                  <span className="inline-block text-xs font-mono font-bold text-gold-400 tracking-wider uppercase">
                    {barber.role}
                  </span>
                  
                  <div className="flex items-start space-x-2 bg-[#0a0a0a]/40 p-2.5 rounded-sm border border-white/5">
                    <ShieldCheck className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                    <p className="text-xs text-white/60 font-light leading-relaxed">
                      <strong>Spécialité :</strong> {barber.specialty}
                    </p>
                  </div>
                  
                  <p className="text-sm text-white/60 font-light leading-relaxed pt-1">
                    {barber.bio}
                  </p>
                </div>

              </div>

              {/* Social Link placeholder space */}
              <div className="mt-6 pt-2 border-t border-white/5 text-center text-xs text-white/30 font-mono">
                Artisan Passionné
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
