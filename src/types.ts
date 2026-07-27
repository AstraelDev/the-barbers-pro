export interface Service {
  id: string;
  name: string;
  category: 'cheveux' | 'barbe' | 'forfait' | 'soin';
  price: number;
  duration: number; // in minutes
  description: string;
  popular?: boolean;
}

export interface Barber {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  reviewsCount: number;
  specialty: string;
  bio: string;
  instagram: string;
}

export interface Appointment {
  id: string;
  services: Service[];
  barber: Barber;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  clientNotes?: string;
  totalPrice: number;
  totalDuration: number;
  createdAt: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
  service: string;
  verified: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  category: 'cut' | 'shop' | 'vibe';
  alt: string;
}
