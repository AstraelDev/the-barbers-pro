import { motion } from 'motion/react';
import { Calendar, ShieldCheck, Sparkles, Star, Users } from 'lucide-react';

interface HeroProps {
  onExploreClick: () => void;
}

export default function Hero({ onExploreClick }: HeroProps) {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-24 md:pt-32 pb-16 overflow-hidden">
      {/* Background radial gradient decoration */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] md:w-[600px] h-[350px] md:h-[600px] rounded-full bg-gold-600/5 blur-[80px] md:blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[300px] md:w-[500px] h-[300px] md:h-[500px] rounded-full bg-charcoal-700/10 blur-[60px] md:blur-[100px] pointer-events-none" />

      {/* Decorative vertical lines for a luxury grid feel */}
      <div className="absolute inset-y-0 left-12 w-[1px] bg-charcoal-900/10 hidden xl:block" />
      <div className="absolute inset-y-0 right-12 w-[1px] bg-charcoal-900/10 hidden xl:block" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Side: Content */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            
            {/* Tagline */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-3 mb-4 text-gold-400"
            >
              <div className="w-12 h-px bg-gold-400"></div>
              <span className="text-xs uppercase tracking-[0.3em] font-semibold">L'Excellence du Barbier Traditionnel</span>
            </motion.div>

            {/* Heading */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-4"
            >
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-serif tracking-wide text-white leading-[1.1]">
                Redéfinissez votre style <br className="hidden md:block" />
                <span className="italic text-gold-400 font-normal">à l'Atelier</span>
              </h1>
              <p className="text-base md:text-lg text-white/60 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
                The Barbers Pro incarne l'alliance parfaite entre le savoir-faire ancestral du coupe-chou et les coupes urbaines de précision au cœur du Vieux-Lille.
              </p>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2"
            >
              <button
                onClick={onExploreClick}
                className="w-full sm:w-auto px-8 py-4 bg-gold-400 text-[#0a0a0a] font-display font-bold text-xs uppercase tracking-widest rounded-sm hover:bg-gold-300 transition-all duration-300 active:scale-95 flex items-center justify-center space-x-2 cursor-pointer shadow-lg"
                id="hero-explore-btn"
              >
                <span>DÉCOUVRIR LES PRESTATIONS</span>
              </button>
            </motion.div>

            {/* Brand Indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-3 gap-4 pt-6 border-t border-charcoal-900 max-w-lg mx-auto lg:mx-0"
            >
              <div className="text-left">
                <span className="block font-display font-bold text-2xl text-white">4.9<span className="text-gold-400">★</span></span>
                <span className="block text-xs text-charcoal-400 font-medium">740+ Avis Clients</span>
              </div>
              <div className="text-left border-l border-charcoal-900 pl-4">
                <span className="block font-display font-bold text-2xl text-white">100%</span>
                <span className="block text-xs text-charcoal-400 font-medium">Prestations Pro</span>
              </div>
              <div className="text-left border-l border-charcoal-900 pl-4">
                <span className="block font-display font-bold text-2xl text-white">3</span>
                <span className="block text-xs text-charcoal-400 font-medium">Maîtres Barbiers</span>
              </div>
            </motion.div>

          </div>

          {/* Right Side: High-End Interactive Visuals */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            
            {/* Visual Frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-full max-w-[380px] md:max-w-[420px] aspect-[4/5] rounded-sm overflow-hidden shadow-2xl border border-white/10 group"
            >
              {/* Main Image */}
              <img
                src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=600"
                alt="The Barbers Pro Shop"
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 brightness-[0.85]"
                referrerPolicy="no-referrer"
              />

              {/* Gold gradient layer overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/20 to-transparent pointer-events-none" />

              {/* Floating Widget 1: Live Status */}
              <div className="absolute top-4 left-4 glass-panel px-3.5 py-2 rounded-sm flex items-center space-x-2 shadow-lg">
                <div className="w-2 h-2 rounded-full bg-gold-400 animate-pulse" />
                <span className="text-[10px] font-bold tracking-widest font-mono text-gold-400 uppercase">OUVERT</span>
              </div>

              {/* Floating Widget 2: Luxury Stamp */}
              <div className="absolute bottom-6 left-6 right-6 glass-panel-heavy p-4 rounded-sm border border-gold-400/10 shadow-xl space-y-2">
                <div className="flex items-center space-x-2 text-gold-400">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <Star className="w-3.5 h-3.5 fill-current" />
                </div>
                <p className="text-xs text-white/90 font-serif italic leading-relaxed">
                  "Une expérience inoubliable. Du soin de barbe au café de bienvenue, tout est absolument parfait."
                </p>
                <div className="flex justify-between items-center pt-2 border-t border-white/10">
                  <span className="text-[10px] text-white/40 uppercase tracking-wider font-semibold">— Laurent B.</span>
                  <div className="flex items-center space-x-1 text-[9px] text-gold-400 uppercase tracking-widest font-bold">
                    <ShieldCheck className="w-3 h-3" />
                    <span>Vérifié</span>
                  </div>
                </div>
              </div>

            </motion.div>

            {/* Background elements */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-full border-4 border-gold-400/5 pointer-events-none" />
            <div className="absolute -top-6 -left-6 w-24 h-24 rounded-full border border-gold-400/5 pointer-events-none" />

          </div>

        </div>
      </div>

      {/* Background Decorative Text from Design HTML */}
      <div className="absolute bottom-4 left-10 text-[100px] md:text-[180px] lg:text-[220px] font-serif italic text-white/[0.02] leading-none pointer-events-none select-none z-0">
        Excellence
      </div>
    </section>
  );
}
