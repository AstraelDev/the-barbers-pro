import { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Eye, ArrowLeftRight } from 'lucide-react';

interface Transformation {
  id: string;
  title: string;
  description: string;
  beforeImg: string;
  afterImg: string;
}

const TRANSFORMATIONS: Transformation[] = [
  {
    id: 't1',
    title: 'Le Dégradé Américain Extrême',
    description: 'De cheveux longs indisciplinés à un Skin Fade d\'une netteté absolue par Thomas.',
    beforeImg: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=600',
    afterImg: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 't2',
    title: 'La Restructuration de Barbe',
    description: 'Une barbe fournie sculptée et hydratée avec précision au coupe-chou par Alexandre.',
    beforeImg: 'https://images.unsplash.com/photo-1550246140-5119ae4790b8?auto=format&fit=crop&q=80&w=600',
    afterImg: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&q=80&w=600'
  }
];

export default function BeforeAfter() {
  const [activeTab, setActiveTab] = useState<string>('t1');
  const [sliderPosition, setSliderPosition] = useState<number>(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef<boolean>(false);

  const activeTransform = TRANSFORMATIONS.find(t => t.id === activeTab) || TRANSFORMATIONS[0];

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(position);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging.current) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging.current) return;
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  useEffect(() => {
    const handleGlobalMouseUp = () => {
      isDragging.current = false;
    };
    
    window.addEventListener('mouseup', handleGlobalMouseUp);
    window.addEventListener('touchend', handleGlobalMouseUp);
    
    return () => {
      window.removeEventListener('mouseup', handleGlobalMouseUp);
      window.removeEventListener('touchend', handleGlobalMouseUp);
    };
  }, []);

  const handleMouseDown = () => {
    isDragging.current = true;
  };

  return (
    <section id="before-after" className="py-24 bg-charcoal-900/30 border-t border-charcoal-900 relative">
      <div className="absolute top-12 left-12 w-48 h-48 rounded-full bg-gold-400/[0.02] blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-semibold tracking-[0.3em] text-gold-400 uppercase">Art & Savoir-Faire</span>
          <h2 className="text-3xl md:text-5xl font-serif text-white tracking-wide">
            Nos métamorphoses <span className="italic text-gold-400 font-normal">signatures</span>
          </h2>
          <div className="w-12 h-px bg-gold-400/50 mx-auto" />
          <p className="text-white/60 font-light text-sm md:text-base leading-relaxed">
            Glissez le curseur de gauche à droite pour apprécier le soin du détail, la précision des lignes et l'impact de nos services.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex justify-center space-x-4 mb-12">
          {TRANSFORMATIONS.map(t => (
            <button
              key={t.id}
              onClick={() => {
                setActiveTab(t.id);
                setSliderPosition(50); // Reset position
              }}
              className={`px-5 py-3 rounded-sm font-display font-bold text-xs uppercase tracking-widest transition-all duration-300 cursor-pointer ${
                activeTab === t.id
                  ? 'bg-gold-400 text-[#0a0a0a] shadow-md shadow-gold-500/10'
                  : 'bg-[#0a0a0a]/50 text-white/60 border border-white/10 hover:text-white hover:bg-white/[0.02]'
              }`}
            >
              {t.title}
            </button>
          ))}
        </div>

        {/* Slider Widget */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Slider canvas */}
          <div className="lg:col-span-7 flex flex-col items-center">
            <div
              ref={containerRef}
              onMouseMove={(e) => {
                if (isDragging.current) handleMove(e.clientX);
              }}
              onTouchMove={(e) => {
                if (isDragging.current) handleMove(e.touches[0].clientX);
              }}
              className="relative w-full max-w-[550px] aspect-[4/5] rounded-sm overflow-hidden border border-white/10 shadow-2xl select-none cursor-ew-resize"
              style={{ touchAction: 'none' }}
            >
              {/* After image (background) */}
              <img
                src={activeTransform.afterImg}
                alt="Après transformation"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                referrerPolicy="no-referrer"
              />
              <div className="absolute right-4 bottom-4 bg-[#0a0a0a]/85 backdrop-blur-sm border border-gold-400/20 text-gold-400 px-3 py-1.5 rounded-sm text-[10px] font-mono font-bold tracking-widest z-10 uppercase">
                Après
              </div>

              {/* Before image (clipped over) */}
              <div
                className="absolute inset-0 overflow-hidden pointer-events-none"
                style={{ width: `${sliderPosition}%` }}
              >
                <img
                  src={activeTransform.beforeImg}
                  alt="Avant transformation"
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none max-w-none"
                  style={{ width: containerRef.current?.getBoundingClientRect().width }}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute left-4 bottom-4 bg-[#0a0a0a]/85 backdrop-blur-sm border border-white/10 text-white/60 px-3 py-1.5 rounded-sm text-[10px] font-mono font-bold tracking-widest z-10 uppercase">
                  Avant
                </div>
              </div>

              {/* Slider Line Separator */}
              <div
                className="absolute inset-y-0 w-0.5 bg-gold-400 cursor-ew-resize pointer-events-none"
                style={{ left: `${sliderPosition}%` }}
              >
                {/* Grab handle */}
                <div
                  onMouseDown={handleMouseDown}
                  onTouchStart={handleMouseDown}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#0a0a0a] border border-gold-400 shadow-xl flex items-center justify-center cursor-ew-resize hover:scale-110 active:scale-95 transition-transform pointer-events-auto z-20"
                >
                  <ArrowLeftRight className="w-3.5 h-3.5 text-gold-400" />
                </div>
              </div>

            </div>
            
            <p className="text-[11px] text-white/40 font-mono mt-4 flex items-center space-x-1.5 uppercase tracking-wider">
              <Eye className="w-3.5 h-3.5 text-gold-400" />
              <span>Faites glisser pour comparer la transformation</span>
            </p>
          </div>

          {/* Explanation content */}
          <div className="lg:col-span-5 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-gold-400/10 border border-gold-400/20 text-gold-400">
              <Sparkles className="w-3.5 h-3.5" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Métamorphose Confirmée</span>
            </div>
            
            <h3 className="text-2xl md:text-3xl font-serif text-white tracking-wide">
              {activeTransform.title}
            </h3>
            
            <p className="text-white/60 font-light leading-relaxed text-sm md:text-base">
              {activeTransform.description}
            </p>

            <div className="space-y-4 pt-4 border-t border-white/5">
              <div className="flex items-start space-x-3 text-left">
                <div className="w-6 h-6 rounded-sm bg-gold-400/10 flex items-center justify-center text-gold-400 font-serif text-xs font-bold shrink-0 mt-0.5">
                  1
                </div>
                <div>
                  <h4 className="text-white font-serif font-semibold text-sm">Analyse de la morphologie</h4>
                  <p className="text-xs text-white/40 leading-relaxed mt-0.5">Nous étudions la forme de votre visage et le sens d'implantation pour définir la coupe idéale.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3 text-left">
                <div className="w-6 h-6 rounded-sm bg-gold-400/10 flex items-center justify-center text-gold-400 font-serif text-xs font-bold shrink-0 mt-0.5">
                  2
                </div>
                <div>
                  <h4 className="text-white font-serif font-semibold text-sm">Précision chirurgicale</h4>
                  <p className="text-xs text-white/40 leading-relaxed mt-0.5">Chaque fondu est réalisé avec des tondeuses haut de gamme et fini manuellement au coupe-chou.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 text-left">
                <div className="w-6 h-6 rounded-sm bg-gold-400/10 flex items-center justify-center text-gold-400 font-serif text-xs font-bold shrink-0 mt-0.5">
                  3
                </div>
                <div>
                  <h4 className="text-white font-serif font-semibold text-sm">Hydratation & Soin</h4>
                  <p className="text-xs text-white/40 leading-relaxed mt-0.5">Utilisation d'huiles organiques françaises et serviettes chaudes aromatiques pour nourrir la peau.</p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
