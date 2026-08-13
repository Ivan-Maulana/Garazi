export interface Offer {
  dealerId: string;
  dealerName: string;
  location: string;
  isVerified: boolean;
  rating: number;
  unitYear: number;
  mileageKM: string;
  condition: string;
  price: number;
  priceDisplay: string;
  warrantyNotes: string;
  whatsappNumber: string;
  photos?: string[];
}

export interface Feature {
  name: string;
  icon: string;
  image: string;
}

export interface Specs {
  engine: string;
  power: string;
  transmission: string;
  fuel: string;
  seats: string;
  consumption: string;
  safety: string;
}

export interface Model {
  id: string;
  name: string;
  brand: string;
  bodyType: string;
  startingPrice: number;
  priceRangeDisplay: string;
  image: string;
  description?: string;
  featured?: boolean;
  specs: Specs;
  features: Feature[];
  dealers: Offer[];
}

export interface DealerMaster {
  id: string;
  name: string;
  location: string;
  rating: number;
  reviewsCount: number;
  isVerified: boolean;
  phone: string;
  whatsappNumber: string;
  address: string;
  operatingHours: string;
  bannerImage: string;
  avatarIcon: string;
  description: string;
  badges: string[];
}