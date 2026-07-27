import { Service, Barber, Review, FAQItem, GalleryItem } from './types';

export const SERVICES: Service[] = [
  // CHEVEUX
  {
    id: 's1',
    name: 'Coupe Traditionnelle',
    category: 'cheveux',
    price: 25,
    duration: 30,
    description: 'Shampoing traitant, coupe sur-mesure aux ciseaux et tondeuse, coiffage avec nos cires de haute qualité.',
    popular: true
  },
  {
    id: 's2',
    name: 'Dégradé Américain (Skin Fade)',
    category: 'cheveux',
    price: 29,
    duration: 40,
    description: 'Technique avancée de fondu à blanc progressif, shampoing, finitions rasoir et lotion tonique rafraîchissante.',
    popular: true
  },
  {
    id: 's3',
    name: 'Coupe Couronne / Rasage Crâne',
    category: 'cheveux',
    price: 20,
    duration: 25,
    description: 'Rasage complet du crâne à l\'ancienne au coupe-chou avec mousse chaude, ou tonte uniforme de précision.'
  },
  // BARBE
  {
    id: 's4',
    name: 'Taille de Barbe Classique',
    category: 'barbe',
    price: 18,
    duration: 20,
    description: 'Taille aux ciseaux et tondeuse, définition des contours à la tondeuse de précision et huile hydratante.'
  },
  {
    id: 's5',
    name: 'Rituel Barbe Traditionnelle',
    category: 'barbe',
    price: 26,
    duration: 35,
    description: 'Taille personnalisée, application d\'une serviette chaude parfumée, rasage des contours au coupe-chou, massage facial et baume apaisant.',
    popular: true
  },
  // FORFAITS
  {
    id: 's6',
    name: 'Le Forfait Pro (Coupe + Barbe Traditionnelle)',
    category: 'forfait',
    price: 45,
    duration: 60,
    description: 'Notre signature. Coupe de cheveux au choix, rituel barbe à l\'ancienne avec serviette chaude, shampoing et coiffage.',
    popular: true
  },
  {
    id: 's7',
    name: 'L\'Impérial (Coupe + Barbe + Soin Express)',
    category: 'forfait',
    price: 59,
    duration: 75,
    description: 'L\'expérience ultime. Coupe de cheveux premium, rituel barbe au coupe-chou, shampoing massant, gommage visage et masque au charbon noir actif.'
  },
  {
    id: 's8',
    name: 'Père & Fils (Moins de 12 ans)',
    category: 'forfait',
    price: 38,
    duration: 50,
    description: 'Un moment de complicité. Deux coupes traditionnelles pour le père et son fils avec shampoing et coiffage.'
  },
  // SOINS
  {
    id: 's9',
    name: 'Soin Visage Black Mask',
    category: 'soin',
    price: 15,
    duration: 20,
    description: 'Masque peel-off purifiant au charbon actif pour éliminer les impuretés, précédé d\'un bain de vapeur.'
  },
  {
    id: 's10',
    name: 'Gommage & Massage Crânien',
    category: 'soin',
    price: 12,
    duration: 15,
    description: 'Massage relaxant du cuir chevelu avec shampoing gommant mentholé énergisant sous serviette chaude.'
  }
];

export const BARBERS: Barber[] = [
  {
    id: 'b1',
    name: 'Alexandre',
    role: 'Maître Barbier & Fondateur',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=500',
    rating: 4.9,
    reviewsCount: 342,
    specialty: 'Rasage à l\'ancienne & Coupe ciseaux classique',
    bio: 'Avec plus de 12 ans d\'expérience internationale, Alexandre a fondé The Barbers Pro pour faire revivre l\'art du rasage traditionnel avec une touche de modernité.',
    instagram: 'alex_thebarber_pro'
  },
  {
    id: 'b2',
    name: 'Thomas',
    role: 'Expert Dégradés & Visagiste',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=500',
    rating: 4.8,
    reviewsCount: 215,
    specialty: 'Dégradé américain (Skin Fade) & Hair Art / Motifs',
    bio: 'Thomas est le maître des fondus et de la précision millimétrée. Toujours à l\'affût des dernières tendances urbaines et des coupes modernes.',
    instagram: 'thomas_fade_master'
  },
  {
    id: 'b3',
    name: 'Lucas',
    role: 'Barbier Styliste',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=500',
    rating: 4.9,
    reviewsCount: 184,
    specialty: 'Entretien des barbes longues & Soins du visage',
    bio: 'Lucas est un passionné du poil. Spécialisé dans la sculpture et l\'équilibrage des barbes longues et moyennes, il saura adapter votre barbe à la forme de votre visage.',
    instagram: 'lucas_beard_sculptor'
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'r1',
    author: 'Julien M.',
    rating: 5,
    comment: 'Le meilleur salon de Lille sans aucun doute ! L\'accueil est fantastique, l\'ambiance très classe avec une petite boisson offerte, et Alexandre fait des merveilles sur ma barbe. Le rituel serviette chaude est un pur bonheur.',
    date: 'Il y a 3 jours',
    service: 'Le Forfait Pro',
    verified: true
  },
  {
    id: 'r2',
    author: 'Maxime D.',
    rating: 5,
    comment: 'Thomas est un magicien. Mon dégradé américain est d\'une précision chirurgicale, la transition est incroyable. Salon très propre et design hyper soigné. Je recommande les yeux fermés !',
    date: 'Il y a 1 semaine',
    service: 'Dégradé Américain (Skin Fade)',
    verified: true
  },
  {
    id: 'r3',
    author: 'Sébastien L.',
    rating: 4,
    comment: 'Très belle découverte. Un cadre haut de gamme, des professionnels passionnés qui prennent leur temps pour vous conseiller. J\'ai fait le soin Black Mask en plus de ma coupe, ma peau revit !',
    date: 'Il y a 2 semaines',
    service: 'Coupe Traditionnelle + Black Mask',
    verified: true
  },
  {
    id: 'r4',
    author: 'Guillaume V.',
    rating: 5,
    comment: 'Excellent service. J\'y vais toutes les deux semaines pour ma barbe avec Lucas. C\'est toujours parfait, l\'huile de barbe qu\'ils utilisent sent divinement bon.',
    date: 'Il y a 3 semaines',
    service: 'Rituel Barbe Traditionnelle',
    verified: true
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'f1',
    question: 'Faut-il obligatoirement réserver en ligne ?',
    answer: 'La réservation en ligne est fortement recommandée pour vous garantir un créneau sans attente. Cependant, nous accueillons également les clients sans rendez-vous (selon nos disponibilités du moment).'
  },
  {
    id: 'f2',
    question: 'Puis-je annuler ou reporter mon rendez-vous ?',
    answer: 'Bien sûr. Vous pouvez annuler ou reporter votre rendez-vous directement depuis le site (rubrique "Mes Rendez-vous") ou par téléphone jusqu\'à 4 heures avant l\'heure prévue, sans aucun frais.'
  },
  {
    id: 'f3',
    question: 'Quels types de paiement acceptez-vous au salon ?',
    answer: 'Nous acceptons les paiements en espèces, par Carte Bancaire (Visa, Mastercard, Amex), Apple Pay et chèques.'
  },
  {
    id: 'f4',
    question: 'Où se situe exactement le salon et où se garer ?',
    answer: 'Nous sommes situés au 15 Rue de la Clef, au cœur du Vieux-Lille. Plusieurs parkings publics sont disponibles à proximité : Parking Louise de Bettignies (à 3 min à pied) et Parking Grand Place (à 5 min à pied).'
  },
  {
    id: 'f5',
    question: 'Quels produits utilisez-vous pour les cheveux et la barbe ?',
    answer: 'Nous travaillons exclusivement avec des marques professionnelles haut de gamme et écoresponsables comme Reuzel, Layrite, et notre propre gamme d\'huiles et de baumes organiques fabriqués en France.'
  }
];

export const GALLERY: GalleryItem[] = [
  {
    id: 'g1',
    url: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=800',
    category: 'shop',
    alt: 'Salon intérieur design industriel et boisé'
  },
  {
    id: 'g2',
    url: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&q=80&w=800',
    category: 'cut',
    alt: 'Rasage de barbe traditionnel au coupe-chou'
  },
  {
    id: 'g3',
    url: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&q=80&w=800',
    category: 'cut',
    alt: 'Coupe homme dégradé de haute précision'
  },
  {
    id: 'g4',
    url: 'https://images.unsplash.com/photo-1512864084360-7c0c4d0a0845?auto=format&fit=crop&q=80&w=800',
    category: 'vibe',
    alt: 'Outils de barbier professionnels vintage'
  },
  {
    id: 'g5',
    url: 'https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&q=80&w=800',
    category: 'shop',
    alt: 'Espace d\'attente confortable avec fauteuils en cuir'
  },
  {
    id: 'g6',
    url: 'https://images.unsplash.com/photo-1605497746444-ac9dbd324ce8?auto=format&fit=crop&q=80&w=800',
    category: 'cut',
    alt: 'Soin du visage et gommage rafraîchissant'
  }
];

export const OPENING_HOURS = {
  monday: { open: '10:00', close: '19:00', isClosed: false },
  tuesday: { open: '09:00', close: '20:00', isClosed: false },
  wednesday: { open: '09:00', close: '20:00', isClosed: false },
  thursday: { open: '09:00', close: '21:00', isClosed: false }, // Late night!
  friday: { open: '09:00', close: '20:00', isClosed: false },
  saturday: { open: '08:30', close: '19:00', isClosed: false },
  sunday: { open: '', close: '', isClosed: true } // Closed!
};
