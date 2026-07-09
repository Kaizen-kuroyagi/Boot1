export interface Coffee {
  id: string;
  name: string;
  description: string;
  origin: string;
  roastLevel: 'Light' | 'Medium' | 'Dark';
  notes: string[];
  brewingMethod: string;
  price: number;
  image: string;
  rating: number;
  reviews: { name: string; rating: number; comment: string; date: string }[];
  tastingProfile: {
    sweetness: number; // 1-5
    acidity: number;    // 1-5
    body: number;       // 1-5
    aroma: number;      // 1-5
    roast: number;      // 1-5
  };
}

export interface Equipment {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  image: string;
  usageTips: string[];
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  brewingTime: string;
}

export interface CoffeeEvent {
  id: string;
  name: string;
  description: string;
  date: string;
  time: string;
  price: number;
  spacesTotal: number;
  spacesLeft: number;
  image: string;
  instructor: string;
}

export interface CartItem {
  id: string;
  itemType: 'coffee' | 'equipment';
  name: string;
  price: number;
  quantity: number;
  image: string;
  detail?: string; // e.g. "Whole Bean", "Coarse Grind"
}

export interface SubscriptionLevel {
  id: string;
  name: string;
  price: number;
  description: string;
  frequency: string;
  benefits: string[];
  popular: boolean;
}

export interface SocialPost {
  id: string;
  username: string;
  avatar: string;
  image?: string;
  content: string;
  likes: number;
  hasLiked?: boolean;
  commentsCount: number;
  timestamp: string;
  isSimulated?: boolean;
}
