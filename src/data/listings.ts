export interface Listing {
  id: number;
  title: string;
  price: number;
  location: string;
  image: string;
  category: string;
  date: string;
  condition: string;
  description: string;
  seller: {
    name: string;
    rating: number;
    joinedDate: string;
    avatar: string;
  };
}

export const listings: Listing[] = [
  {
    id: 1,
    title: "iPhone 13 Pro - Excellent état",
    price: 650,
    location: "Lyon, Rhône",
    image: "https://images.pexels.com/photos/5750001/pexels-photo-5750001.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    category: "Électronique",
    date: "Il y a 2 jours",
    condition: "Très bon état",
    description: "iPhone 13 Pro 256Go Graphite. Acheté il y a 1 an. Parfait état, toujours protégé par une coque et un film en verre trempé. Batterie à 92%. Vendu avec sa boîte d'origine et ses accessoires neufs.",
    seller: {
      name: "Alexandre D.",
      rating: 4.9,
      joinedDate: "Membre depuis 2022",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100&q=80"
    }
  },
  {
    id: 2,
    title: "Vélo électrique Décathlon - Riverside 500",
    price: 950,
    location: "Paris 15, Paris",
    image: "https://images.pexels.com/photos/2909076/pexels-photo-2909076.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    category: "Sports & Loisirs",
    date: "Il y a 4 jours",
    condition: "Bon état",
    description: "Vélo électrique Riverside 500 de Décathlon. Acheté il y a 2 ans, peu utilisé (moins de 1500km). Batterie 36V 8.8Ah avec une autonomie d'environ 60km. Vitesse max: 25km/h. Livré avec le chargeur et un antivol.",
    seller: {
      name: "Marie L.",
      rating: 4.7,
      joinedDate: "Membre depuis 2021",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100&q=80"
    }
  },
  {
    id: 3,
    title: "Table à manger en chêne massif",
    price: 400,
    location: "Toulouse, Haute-Garonne",
    image: "https://images.pexels.com/photos/2092058/pexels-photo-2092058.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    category: "Maison & Jardin",
    date: "Il y a 1 jour",
    condition: "Comme neuf",
    description: "Magnifique table en chêne massif 180x90cm. Achetée chez Maisons du Monde il y a 1 an pour 900€. Parfait état, vendue car déménagement à l'étranger. Peut accueillir confortablement 8 personnes.",
    seller: {
      name: "Julien M.",
      rating: 4.8,
      joinedDate: "Membre depuis 2020",
      avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100&q=80"
    }
  },
  {
    id: 4,
    title: "PlayStation 5 Edition Digitale",
    price: 350,
    location: "Nice, Alpes-Maritimes",
    image: "https://images.pexels.com/photos/4219883/pexels-photo-4219883.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    category: "Électronique",
    date: "Il y a 3 jours",
    condition: "Bon état",
    description: "PlayStation 5 Edition Digitale avec une manette DualSense. Achetée il y a 6 mois. En parfait état, vendue dans sa boîte d'origine. Raison de la vente : achat de la version avec lecteur de disque.",
    seller: {
      name: "Thomas B.",
      rating: 4.6,
      joinedDate: "Membre depuis 2023",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100&q=80"
    }
  },
  {
    id: 5,
    title: "Machine à café Nespresso Vertuo",
    price: 80,
    location: "Bordeaux, Gironde",
    image: "https://images.pexels.com/photos/4146400/pexels-photo-4146400.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    category: "Électroménager",
    date: "Il y a 5 jours",
    condition: "Très bon état",
    description: "Machine à café Nespresso Vertuo Next achetée il y a 18 mois. Très peu utilisée, comme neuve. Vendue avec le guide d'utilisation et un lot de 30 capsules variées.",
    seller: {
      name: "Sophie D.",
      rating: 5.0,
      joinedDate: "Membre depuis 2021",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100&q=80"
    }
  },
  {
    id: 6,
    title: "Appareil photo Canon EOS 200D",
    price: 450,
    location: "Lille, Nord",
    image: "https://images.pexels.com/photos/51383/photo-camera-subject-photographer-51383.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    category: "Électronique",
    date: "Il y a 6 jours",
    condition: "Bon état",
    description: "Canon EOS 200D avec objectif 18-55mm. Environ 8000 déclenchements. Parfaitement fonctionnel, quelques petites marques d'usure sur le boîtier. Vendu avec batterie, chargeur, sangle et carte mémoire 64GB.",
    seller: {
      name: "Nicolas P.",
      rating: 4.8,
      joinedDate: "Membre depuis 2019",
      avatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100&q=80"
    }
  },
  {
    id: 7,
    title: "Canapé d'angle convertible gris",
    price: 320,
    location: "Nantes, Loire-Atlantique",
    image: "https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    category: "Maison & Jardin",
    date: "Il y a 7 jours",
    condition: "Bon état",
    description: "Canapé d'angle convertible en tissu gris. Dimension: 240x180cm. Acheté chez IKEA il y a 3 ans. Bon état général, quelques traces d'usure minimes. Livraison possible dans un rayon de 20km.",
    seller: {
      name: "Camille R.",
      rating: 4.5,
      joinedDate: "Membre depuis 2020",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100&q=80"
    }
  },
  {
    id: 8,
    title: "Guitare électrique Fender Stratocaster",
    price: 550,
    location: "Strasbourg, Bas-Rhin",
    image: "https://images.pexels.com/photos/1407322/pexels-photo-1407322.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    category: "Instruments de musique",
    date: "Il y a 2 jours",
    condition: "Très bon état",
    description: "Fender Stratocaster Player Series, couleur sunburst, fabrication mexicaine. Achetée en 2021, très peu utilisée. Vendue avec housse de transport rembourrée et câble jack de qualité.",
    seller: {
      name: "Mathieu G.",
      rating: 4.9,
      joinedDate: "Membre depuis 2021",
      avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100&q=80"
    }
  }
];

export const categories = [
  { id: 1, name: "Électronique", icon: "📱", count: 152 },
  { id: 2, name: "Mode", icon: "👗", count: 98 },
  { id: 3, name: "Maison & Jardin", icon: "🏡", count: 207 },
  { id: 4, name: "Sports & Loisirs", icon: "🚲", count: 113 },
  { id: 5, name: "Auto-Moto", icon: "🚗", count: 76 },
  { id: 6, name: "Instruments de musique", icon: "🎸", count: 45 },
  { id: 7, name: "Électroménager", icon: "🔌", count: 83 },
  { id: 8, name: "Livres, Films & Musique", icon: "📚", count: 134 }
];
