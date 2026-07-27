import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQS } from '../data';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>('f1');

  const toggleFAQ = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-24 bg-charcoal-950 border-t border-charcoal-900 relative">
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-72 h-72 rounded-full bg-gold-400/[0.01] blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 md:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-semibold tracking-[0.3em] text-gold-400 uppercase">Foire aux Questions</span>
          <h2 className="text-3xl md:text-5xl font-serif text-white tracking-wide">
            Des réponses à vos <span className="italic text-gold-400 font-normal">interrogations</span>
          </h2>
          <div className="w-12 h-px bg-gold-400/50 mx-auto" />
          <p className="text-white/60 font-light text-sm md:text-base leading-relaxed">
            Vous préparez votre première visite chez nous ? Retrouvez toutes les informations pratiques pour organiser au mieux votre rendez-vous.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`glass-panel rounded-sm overflow-hidden transition-all duration-300 ${
                  isOpen ? 'border-gold-400/25 bg-[#0a0a0a]/30' : 'hover:border-white/10'
                }`}
              >
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full py-5 px-6 flex justify-between items-center text-left focus:outline-none focus:ring-0 cursor-pointer"
                >
                  <div className="flex items-center space-x-3.5 pr-4">
                    <HelpCircle className="w-5 h-5 text-gold-400 shrink-0" />
                    <span className="font-serif text-sm md:text-base text-white hover:text-gold-300 transition-colors">
                      {faq.question}
                    </span>
                  </div>
                  <div className="w-8 h-8 rounded-sm bg-[#0a0a0a] flex items-center justify-center border border-white/5 shrink-0 text-gold-400">
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="px-6 pb-6 pt-1 text-left text-xs md:text-sm text-white/60 font-light leading-relaxed border-t border-white/5">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
