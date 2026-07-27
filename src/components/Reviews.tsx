import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Review } from '../types';
import { INITIAL_REVIEWS, SERVICES } from '../data';
import { Star, MessageSquare, Check, ShieldCheck, PenTool, ThumbsUp } from 'lucide-react';

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [author, setAuthor] = useState('');
  const [rating, setRating] = useState(5);
  const [hoveredRating, setHoveredRating] = useState<number | null>(null);
  const [comment, setComment] = useState('');
  const [service, setService] = useState('Le Forfait Pro');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [likedReviews, setLikedReviews] = useState<Record<string, boolean>>({});

  // Load reviews from localStorage + static initial data
  useEffect(() => {
    const stored = localStorage.getItem('tbp_reviews');
    if (stored) {
      setReviews(JSON.parse(stored));
    } else {
      setReviews(INITIAL_REVIEWS);
    }
  }, []);

  const handleLike = (reviewId: string) => {
    setLikedReviews(prev => ({
      ...prev,
      [reviewId]: !prev[reviewId]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author || !comment) return;

    const newReview: Review = {
      id: `rev-${Date.now()}`,
      author,
      rating,
      comment,
      date: "Aujourd'hui",
      service,
      verified: true
    };

    const updated = [newReview, ...reviews];
    setReviews(updated);
    localStorage.setItem('tbp_reviews', JSON.stringify(updated));

    // Reset Form & Show confirmation
    setAuthor('');
    setRating(5);
    setComment('');
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setShowForm(false);
    }, 2000);
  };

  // Stats calculation
  const totalReviewsCount = 740 + (reviews.length - INITIAL_REVIEWS.length);
  const averageRating = 4.9;

  return (
    <section id="reviews" className="py-24 bg-charcoal-950 border-t border-charcoal-900 relative">
      <div className="absolute bottom-12 right-12 w-64 h-64 rounded-full bg-gold-600/[0.01] blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-semibold tracking-[0.3em] text-gold-400 uppercase">La Voix de Nos Clients</span>
          <h2 className="text-3xl md:text-5xl font-serif text-white tracking-wide">
            Apprécié par <span className="italic text-gold-400 font-normal">notre communauté</span>
          </h2>
          <div className="w-12 h-px bg-gold-400/50 mx-auto" />
          <p className="text-white/60 font-light text-sm md:text-base leading-relaxed">
            Découvrez les retours authentiques de nos clients fidèles qui font confiance à l'expertise de nos barbiers chaque semaine.
          </p>
        </div>

        {/* Stats and Action Bar */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center mb-16 bg-[#0a0a0a]/40 p-6 md:p-8 rounded-sm border border-white/5">
          
          {/* Big Rating Summary */}
          <div className="md:col-span-4 text-center md:text-left space-y-2 md:border-r md:border-white/5 pr-0 md:pr-8">
            <span className="text-6xl font-serif font-black text-white">{averageRating}</span>
            <div className="flex justify-center md:justify-start items-center space-x-1 text-gold-400">
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
            </div>
            <p className="text-xs text-white/40 font-mono">Note moyenne sur {totalReviewsCount} avis Google & Salon</p>
          </div>

          {/* Detailed rating bars */}
          <div className="md:col-span-5 space-y-2 text-left">
            <div className="flex items-center space-x-3">
              <span className="text-xs font-mono font-semibold text-white/40 w-12">5 étoiles</span>
              <div className="flex-1 h-1.5 bg-[#0a0a0a] rounded-sm overflow-hidden">
                <div className="h-full bg-gold-400 rounded-sm w-[94%]" />
              </div>
              <span className="text-xs font-mono text-white/40 w-8 text-right">94%</span>
            </div>
            <div className="flex items-center space-x-3">
              <span className="text-xs font-mono font-semibold text-white/40 w-12">4 étoiles</span>
              <div className="flex-1 h-1.5 bg-[#0a0a0a] rounded-sm overflow-hidden">
                <div className="h-full bg-gold-400 rounded-sm w-[5%]" />
              </div>
              <span className="text-xs font-mono text-white/40 w-8 text-right">5%</span>
            </div>
            <div className="flex items-center space-x-3">
              <span className="text-xs font-mono font-semibold text-white/40 w-12">3 étoiles</span>
              <div className="flex-1 h-1.5 bg-[#0a0a0a] rounded-sm overflow-hidden">
                <div className="h-full bg-gold-400 rounded-sm w-[1%]" />
              </div>
              <span className="text-xs font-mono text-white/40 w-8 text-right">1%</span>
            </div>
          </div>

          {/* Write a review trigger */}
          <div className="md:col-span-3 flex justify-center md:justify-end">
            <button
              onClick={() => setShowForm(!showForm)}
              className="px-5 py-3 bg-[#0a0a0a] text-gold-400 font-display font-bold text-xs uppercase tracking-widest rounded-sm hover:bg-gold-400 hover:text-[#0a0a0a] border border-white/10 hover:border-gold-400 shadow-lg active:scale-95 transition-all duration-300 flex items-center space-x-1.5 cursor-pointer"
            >
              <PenTool className="w-4 h-4" />
              <span>LAISSER UN AVIS</span>
            </button>
          </div>

        </div>

        {/* Review Submission Form Drawer */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mb-12"
            >
              <form onSubmit={handleSubmit} className="glass-panel p-6 rounded-sm max-w-2xl mx-auto text-left space-y-4">
                <h3 className="font-serif text-lg text-white">Partagez votre expérience</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Author Name */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono uppercase text-white/40 block">Votre Nom</label>
                    <input
                      type="text"
                      required
                      value={author}
                      onChange={(e) => setAuthor(e.target.value)}
                      placeholder="Ex: Alexandre G."
                      className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-white/10 rounded-sm text-sm text-white focus:outline-none focus:border-gold-400/60"
                    />
                  </div>

                  {/* Booked Service dropdown */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono uppercase text-white/40 block">Service Choisi</label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-white/10 rounded-sm text-sm text-white focus:outline-none focus:border-gold-400/60"
                    >
                      {SERVICES.map(s => (
                        <option key={s.id} value={s.name}>{s.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Stars select */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono uppercase text-white/40 block">Votre Note</label>
                  <div className="flex items-center space-x-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoveredRating(star)}
                        onMouseLeave={() => setHoveredRating(null)}
                        className="p-1 focus:outline-none transition-transform active:scale-90 cursor-pointer"
                      >
                        <Star
                          className={`w-6 h-6 ${
                            star <= (hoveredRating ?? rating)
                              ? 'text-gold-400 fill-current'
                              : 'text-white/10'
                          }`}
                        />
                      </button>
                    ))}
                    <span className="text-xs font-mono text-white/40 pl-2">
                      {rating === 5 ? 'Excellent !' : rating === 4 ? 'Très bon' : rating === 3 ? 'Moyen' : rating === 2 ? 'Décevant' : 'Très décevant'}
                    </span>
                  </div>
                </div>

                {/* Comment area */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono uppercase text-white/40 block">Votre Commentaire</label>
                  <textarea
                    rows={3}
                    required
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Qu'avez-vous le plus apprécié (l'accueil, la coupe, la précision, les soins) ?"
                    className="w-full px-4 py-3 bg-[#0a0a0a] border border-white/10 rounded-sm text-sm text-white focus:outline-none focus:border-gold-400/60 resize-none"
                  />
                </div>

                {/* Submit row */}
                <div className="flex justify-between items-center pt-2">
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="text-xs font-semibold text-white/40 hover:text-white cursor-pointer"
                  >
                    Annuler
                  </button>

                  <button
                    type="submit"
                    disabled={isSubmitted}
                    className="px-5 py-2.5 bg-gold-400 text-[#0a0a0a] font-display font-bold text-xs uppercase tracking-widest rounded-sm hover:bg-gold-300 transition-all flex items-center space-x-2 cursor-pointer"
                  >
                    {isSubmitted ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>AVIS ENREGISTRÉ</span>
                      </>
                    ) : (
                      <>
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>SOUMETTRE L'AVIS</span>
                      </>
                    )}
                  </button>
                </div>

              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Reviews List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map((review) => (
            <motion.div
              layout
              key={review.id}
              className="glass-panel p-6 rounded-sm flex flex-col justify-between text-left space-y-4"
            >
              <div className="space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-serif font-semibold text-white">{review.author}</h4>
                    <div className="flex items-center space-x-1.5 mt-0.5">
                      <span className="text-[10px] font-mono text-white/40">{review.date}</span>
                      <span className="text-[10px] text-white/20">•</span>
                      <span className="text-[10px] font-mono text-gold-500 font-bold uppercase">{review.service}</span>
                    </div>
                  </div>
                  
                  {/* Verified badge */}
                  {review.verified && (
                    <div className="flex items-center space-x-1 px-2 py-0.5 rounded-sm bg-emerald-500/10 text-emerald-400 text-[9px] font-mono font-bold uppercase">
                      <ShieldCheck className="w-3 h-3" />
                      <span>Visite Vérifiée</span>
                    </div>
                  )}
                </div>

                {/* Score */}
                <div className="flex items-center space-x-1 text-gold-400">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className={`w-4 h-4 ${idx < review.rating ? 'fill-current' : 'text-white/10'}`}
                    />
                  ))}
                </div>

                <p className="text-sm text-white/60 font-light leading-relaxed">
                  "{review.comment}"
                </p>
              </div>

              {/* Interaction Row */}
              <div className="flex justify-between items-center pt-3 border-t border-white/5">
                <span className="text-[10px] text-white/40">Cette évaluation vous a-t-elle été utile ?</span>
                <button
                  onClick={() => handleLike(review.id)}
                  className={`flex items-center space-x-1.5 text-xs font-mono transition-colors focus:outline-none cursor-pointer ${
                    likedReviews[review.id]
                      ? 'text-gold-400'
                      : 'text-white/40 hover:text-white'
                  }`}
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span>{likedReviews[review.id] ? 'Utile (1)' : 'Utile (0)'}</span>
                </button>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
