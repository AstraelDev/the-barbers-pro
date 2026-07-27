import { useState, useEffect } from 'react';
import { OPENING_HOURS } from '../data';
import { MapPin, Phone, Mail, Clock, ShieldAlert, Navigation, Scissors } from 'lucide-react';

export default function Footer() {
  const [liveStatus, setLiveStatus] = useState({
    isOpen: false,
    text: 'Fermé actuellement',
    color: 'text-rose-400 bg-rose-400/10 border-rose-400/20'
  });

  useEffect(() => {
    const updateStatus = () => {
      const now = new Date();
      const currentDay = now.getDay(); // 0 is Sunday, 1 Monday...
      const currentHour = now.getHours();
      const currentMin = now.getMinutes();
      const currentMinutesTotal = currentHour * 60 + currentMin;

      const daysList = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
      const frenchDays = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
      
      const currentDayKey = daysList[currentDay] as keyof typeof OPENING_HOURS;
      const todayConfig = OPENING_HOURS[currentDayKey];

      if (todayConfig.isClosed) {
        // Find next opening day
        let nextDayIdx = (currentDay + 1) % 7;
        let daysToAdd = 1;
        while (OPENING_HOURS[daysList[nextDayIdx] as keyof typeof OPENING_HOURS].isClosed) {
          nextDayIdx = (nextDayIdx + 1) % 7;
          daysToAdd++;
        }
        const nextDayName = frenchDays[nextDayIdx];
        const nextDayConfig = OPENING_HOURS[daysList[nextDayIdx] as keyof typeof OPENING_HOURS];
        setLiveStatus({
          isOpen: false,
          text: `Fermé • Ouvre ${nextDayName} à ${nextDayConfig.open}`,
          color: 'text-amber-400 bg-amber-400/10 border-amber-400/20'
        });
        return;
      }

      const [openHour, openMin] = todayConfig.open.split(':').map(Number);
      const [closeHour, closeMin] = todayConfig.close.split(':').map(Number);

      const openMinutesTotal = openHour * 60 + openMin;
      const closeMinutesTotal = closeHour * 60 + closeMin;

      if (currentMinutesTotal >= openMinutesTotal && currentMinutesTotal < closeMinutesTotal) {
        // It's open!
        setLiveStatus({
          isOpen: true,
          text: `Ouvert actuellement • Ferme à ${todayConfig.close}`,
          color: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20'
        });
      } else {
        // It's closed
        if (currentMinutesTotal < openMinutesTotal) {
          setLiveStatus({
            isOpen: false,
            text: `Fermé • Ouvre aujourd\'hui à ${todayConfig.open}`,
            color: 'text-amber-400 bg-amber-400/10 border-amber-400/20'
          });
        } else {
          // Find next opening day
          let nextDayIdx = (currentDay + 1) % 7;
          let daysToAdd = 1;
          while (OPENING_HOURS[daysList[nextDayIdx] as keyof typeof OPENING_HOURS].isClosed) {
            nextDayIdx = (nextDayIdx + 1) % 7;
            daysToAdd++;
          }
          const nextDayName = daysToAdd === 1 ? 'demain' : frenchDays[nextDayIdx];
          const nextDayConfig = OPENING_HOURS[daysList[nextDayIdx] as keyof typeof OPENING_HOURS];
          setLiveStatus({
            isOpen: false,
            text: `Fermé actuellement • Ouvre ${nextDayName} à ${nextDayConfig.open}`,
            color: 'text-amber-400 bg-amber-400/10 border-amber-400/20'
          });
        }
      }
    };

    updateStatus();
    // Update state every minute
    const interval = setInterval(updateStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="bg-charcoal-950 text-charcoal-300 pt-20 pb-8 border-t border-charcoal-900 text-left relative overflow-hidden">
      
      {/* Decorative lines */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-gold-400/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
          
          {/* Column 1: Brand & Live Status */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-gold-300 to-gold-600 flex items-center justify-center">
                <Scissors className="w-5 h-5 text-charcoal-950 transform -rotate-45" />
              </div>
              <div>
                <span className="font-display font-bold text-lg tracking-wider text-white block">
                  THE BARBERS<span className="text-gold-400">.PRO</span>
                </span>
                <span className="text-[8px] font-mono tracking-widest text-gold-400 block -mt-1 uppercase">
                  L\'Atelier Vieux-Lille
                </span>
              </div>
            </div>

            <p className="text-xs md:text-sm text-charcoal-400 font-light leading-relaxed">
              Maison de coiffure et barbier haut de gamme. Nous allions la rigueur des coupes modernes au charme incomparable des rituels de rasage traditionnels d\'antan.
            </p>

            {/* Dynamic Live Status badge */}
            <div className={`inline-flex items-center space-x-2.5 px-3 py-1.5 rounded-xl border text-xs font-mono font-bold ${liveStatus.color}`}>
              <span className={`w-2 h-2 rounded-full ${liveStatus.isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-amber-400'}`} />
              <span>{liveStatus.text}</span>
            </div>
            
            {/* Direct contact info */}
            <div className="space-y-2.5 pt-2 text-xs md:text-sm">
              <a href="tel:0320405060" className="flex items-center space-x-3 text-charcoal-400 hover:text-white transition-colors">
                <Phone className="w-4 h-4 text-gold-400" />
                <span>03 20 40 50 60</span>
              </a>
              <a href="mailto:contact@thebarberspro.fr" className="flex items-center space-x-3 text-charcoal-400 hover:text-white transition-colors">
                <Mail className="w-4 h-4 text-gold-400" />
                <span>contact@thebarberspro.fr</span>
              </a>
              <span className="flex items-center space-x-3 text-charcoal-400">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0" />
                <span>15 Rue de la Clef, 59800 Lille</span>
              </span>
            </div>
          </div>

          {/* Column 2: Complete Hours Schedule */}
          <div className="lg:col-span-4 space-y-6">
            <h3 className="font-display font-bold text-sm tracking-widest uppercase text-white pb-3 border-b border-charcoal-900">
              Heures d\'Ouverture
            </h3>
            
            <div className="space-y-2.5 text-xs font-mono">
              <div className="flex justify-between items-center py-0.5">
                <span className="text-charcoal-400">Lundi</span>
                <span className="text-white font-medium">{OPENING_HOURS.monday.open} - {OPENING_HOURS.monday.close}</span>
              </div>
              <div className="flex justify-between items-center py-0.5">
                <span className="text-charcoal-400">Mardi</span>
                <span className="text-white font-medium">{OPENING_HOURS.tuesday.open} - {OPENING_HOURS.tuesday.close}</span>
              </div>
              <div className="flex justify-between items-center py-0.5">
                <span className="text-charcoal-400">Mercredi</span>
                <span className="text-white font-medium">{OPENING_HOURS.wednesday.open} - {OPENING_HOURS.wednesday.close}</span>
              </div>
              <div className="flex justify-between items-center py-0.5 bg-gold-400/5 px-2 py-1 rounded-lg border border-gold-400/10">
                <span className="text-gold-400 font-bold">Jeudi (Nocturne)</span>
                <span className="text-white font-bold">{OPENING_HOURS.thursday.open} - {OPENING_HOURS.thursday.close}</span>
              </div>
              <div className="flex justify-between items-center py-0.5">
                <span className="text-charcoal-400">Vendredi</span>
                <span className="text-white font-medium">{OPENING_HOURS.friday.open} - {OPENING_HOURS.friday.close}</span>
              </div>
              <div className="flex justify-between items-center py-0.5">
                <span className="text-charcoal-400">Samedi</span>
                <span className="text-white font-medium">{OPENING_HOURS.saturday.open} - {OPENING_HOURS.saturday.close}</span>
              </div>
              <div className="flex justify-between items-center py-0.5">
                <span className="text-rose-400">Dimanche</span>
                <span className="text-rose-400/80 italic font-semibold">Fermé</span>
              </div>
            </div>
          </div>

          {/* Column 3: Stylized Map Component */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-display font-bold text-sm tracking-widest uppercase text-white pb-3 border-b border-charcoal-900">
              Notre Localisation
            </h3>

            {/* Stylized dark-themed Map wrapper */}
            <div className="relative aspect-video rounded-xl overflow-hidden border border-charcoal-900 shadow-lg bg-charcoal-950 flex items-center justify-center group">
              {/* Fake aesthetic vector grid background */}
              <div className="absolute inset-0 opacity-15 pointer-events-none" style={{ backgroundImage: 'radial-gradient(var(--color-charcoal-800) 1px, transparent 1px)', backgroundSize: '16px 16px' }} />
              
              {/* Fake vector roads */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-[30%] inset-x-0 h-4 bg-charcoal-900" />
                <div className="absolute left-[40%] inset-y-0 w-4 bg-charcoal-900" />
                <div className="absolute top-[60%] left-[20%] right-0 h-3 bg-charcoal-900 transform -rotate-12" />
                {/* Canal de la Basse Deûle label or simple landmarks */}
                <div className="absolute top-2 left-3 text-[8px] font-mono text-charcoal-600 uppercase">Vieux-Lille</div>
                <div className="absolute bottom-2 right-3 text-[8px] font-mono text-charcoal-600 uppercase">La Grand Place (500m)</div>
              </div>

              {/* Glowing Pin */}
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-gold-400/10 border border-gold-400/30 flex items-center justify-center animate-ping absolute top-0" />
                <div className="w-8 h-8 rounded-full bg-charcoal-950 border-2 border-gold-400 flex items-center justify-center shadow-lg relative z-10">
                  <Scissors className="w-4 h-4 text-gold-400 transform -rotate-45" />
                </div>
                <span className="bg-charcoal-950 border border-gold-400/15 px-2 py-0.5 rounded text-[9px] font-mono font-bold text-white shadow-md mt-1 relative z-10 whitespace-nowrap uppercase tracking-wider">
                  The Barbers Pro
                </span>
              </div>

              {/* Action trigger to Google Maps */}
              <a
                href="https://maps.google.com/?q=15+Rue+de+la+Clef,+59800+Lille"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 bg-charcoal-950/40 opacity-0 group-hover:opacity-100 backdrop-blur-[1px] transition-opacity duration-300 flex items-center justify-center z-20 cursor-pointer"
              >
                <span className="px-4 py-2 bg-gold-400 text-charcoal-950 font-display font-bold text-xs rounded-xl shadow-lg flex items-center space-x-1.5 hover:scale-105 active:scale-95 transition-transform">
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Ouvrir dans Google Maps</span>
                </span>
              </a>

            </div>

            <p className="text-[11px] text-charcoal-500 leading-normal text-left">
              Idéalement placé à 5 min de la station de métro <strong>Rihour</strong> ou <strong>Gare Lille Flandres</strong>. Accès facile, parkings à proximité immédiate.
            </p>
          </div>

        </div>

        {/* Legal & Copyright */}
        <div className="pt-8 border-t border-charcoal-900/60 flex flex-col sm:flex-row justify-between items-center text-xs text-charcoal-500 font-mono space-y-4 sm:space-y-0">
          <div>
            &copy; {new Date().getFullYear()} The Barbers Pro. Tous droits réservés.
          </div>
          <div className="flex space-x-4">
            <span className="hover:text-charcoal-400 cursor-pointer">Mentions Légales</span>
            <span>•</span>
            <span className="hover:text-charcoal-400 cursor-pointer">CGV</span>
            <span>•</span>
            <span className="hover:text-charcoal-400 cursor-pointer">Confidentialité</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
