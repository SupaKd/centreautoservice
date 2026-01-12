import { Wrench, Clock, Shield, Award, Car, Settings, Users, ThumbsUp } from 'lucide-react';

export const GARAGE_INFO = {
  name: 'Centre Auto Services',
  tagline: 'Votre expert automobile à Oyonnax',
  phone: '07 83 28 33 71',
  email: 'contact@centreautoservices.com',
  address: '89 Rue Castellion, 01100 Oyonnax',
  hours: 'Lun-Ven: 8h00-12h00 / 14h00-18h00 Sam: 8h00 / 12h00'
};

export const HERO_IMAGES = {
  background: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=2000',
  mechanic: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=800'
};

export const SERVICES = [
  {
    id: 1,
    icon: Wrench,
    title: 'Entretien & Révision',
    description: 'Vidange, filtres, freinage, distribution selon préconisations constructeur',
    image: 'https://images.unsplash.com/photo-1625047509248-ec889cbff17f?q=80&w=600'
  },
  {
    id: 2,
    icon: Settings,
    title: 'Mécanique générale',
    description: 'Embrayage, suspension, échappement, moteur, boîte de vitesse',
    image: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?q=80&w=600'
  },
  {
    id: 3,
    icon: Car,
    title: 'Pneumatiques',
    description: 'Vente, montage, équilibrage, géométrie toutes marques',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=600'
  },
  {
    id: 4,
    icon: Shield,
    title: 'Contrôle technique',
    description: 'Préparation et passage du contrôle technique, contre-visite',
    image: 'https://images.unsplash.com/photo-1625047509248-ec889cbff17f?q=80&w=800'
  },
  {
    id: 5,
    icon: Clock,
    title: 'Climatisation',
    description: 'Entretien, recharge, désinfection système de climatisation',
    image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?q=80&w=600'
  },
  {
    id: 6,
    icon: Award,
    title: 'Diagnostic électronique',
    description: 'Valise diagnostic multimarques, reprogrammation calculateurs',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=600'
  }
];

export const WHY_US = [
  {
    id: 1,
    icon: Users,
    title: '20 ans d\'expérience',
    description: 'Une équipe de professionnels passionnés à votre service'
  },
  {
    id: 2,
    icon: ThumbsUp,
    title: 'Pièces de qualité',
    description: 'Pièces d\'origine ou équivalentes agréées constructeur'
  },
  {
    id: 3,
    icon: Shield,
    title: 'Garantie travaux',
    description: 'Toutes nos interventions sont garanties'
  },
  {
    id: 4,
    icon: Clock,
    title: 'Devis gratuit',
    description: 'Transparence totale sur nos tarifs et prestations'
  }
];

export const BRANDS = [
  'Renault', 'Peugeot', 'Citroën', 'Volkswagen', 'Audi', 
  'BMW', 'Mercedes', 'Toyota', 'Ford', 'Opel'
];

export const GALLERY_IMAGES = [
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=800',
    alt: 'Atelier de mécanique moderne'
  },
  {
    id: 2,
    url: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=800',
    alt: 'Mécanicien au travail'
  },
  {
    id: 3,
    url: 'https://images.unsplash.com/photo-1625047509248-ec889cbff17f?q=80&w=800',
    alt: 'Entretien véhicule'
  },
  {
    id: 4,
    url: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?q=80&w=800',
    alt: 'Diagnostic électronique'
  }
];