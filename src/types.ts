export interface MenuItem {
  id: string;
  name: string;
  category: 'snacks' | 'starters' | 'primi' | 'secondi' | 'dessert' | 'cocktails' | 'drinks' | 'beers' | 'red' | 'white' | 'orange' | 'sparkling' | 'rose';
  price: number;
  priceGlass?: number; // For wine glass
  priceBottle?: number; // For wine bottle
  descriptionEn?: string;
  descriptionNl?: string;
  specsEn?: string; // For wine info, e.g. "2022, mixed grapes, Piemonte"
  specsNl?: string;
  volume?: string; // E.g. "75cl", "1L"
  abv?: string; // E.g. "11.5%"
  badges?: string[]; // E.g. ["Vegetarian", "Vegan", "Gluten-Free", "Natural", "Chef Recommended"]
  pairedWith?: string[]; // IDs of other menu items that pair well with this
}

export interface Reservation {
  id: string;
  name: string;
  email: string;
  phone: string;
  guests: number;
  date: string;
  time: string;
  dietaryRequests?: string;
  notes?: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
}

export type Language = 'en' | 'nl';
