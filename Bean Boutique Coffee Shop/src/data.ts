import { Coffee, Equipment, CoffeeEvent, SubscriptionLevel, SocialPost } from './types';

export const COFFEES: Coffee[] = [
  {
    id: 'c1',
    name: 'Ethiopian Sidamo Horizon',
    description: 'A prized heritage single-origin bean sourced directly from the high-altitude hills of Sidamo. Features complex floral aromatics and a delicate, tea-like body.',
    origin: 'Sidamo, Ethiopia (Altitude: 2,100m)',
    roastLevel: 'Light',
    notes: ['Jasmine', 'Lemon Peel', 'Bergamot', 'Peach Blossom'],
    brewingMethod: 'Hario V60 Pour-Over',
    price: 18.50,
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviews: [
      { name: 'Sarah M.', rating: 5, comment: 'Absolutely divine. The jasmine notes are incredibly clear, like drinking a fine Earl Grey but with rich coffee body.', date: 'July 5, 2026' },
      { name: 'David K.', rating: 4, comment: 'Very bright acidity. Perfect for my morning chemex brew.', date: 'June 28, 2026' }
    ],
    tastingProfile: { sweetness: 5, acidity: 4, body: 2, aroma: 5, roast: 1 }
  },
  {
    id: 'c2',
    name: 'Andean Velvet Reserve',
    description: 'A smooth, sweet, and highly balanced single-origin grown on the rich volcanic slopes of the Colombian Andes. Perfect for an all-day drinker.',
    origin: 'Huila, Colombia (Altitude: 1,750m)',
    roastLevel: 'Medium',
    notes: ['Milk Chocolate', 'Toasted Caramel', 'Red Apple', 'Hazelnut'],
    brewingMethod: 'Classic French Press / Drip Coffee',
    price: 16.00,
    image: 'https://images.unsplash.com/photo-1507133750040-4a8f57021571?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    reviews: [
      { name: 'James L.', rating: 5, comment: 'This is my daily driver. Outstanding chocolate sweetness and absolutely zero bitterness.', date: 'July 8, 2026' },
      { name: 'Elena R.', rating: 4, comment: 'Super balanced, works incredibly well with a splash of warm oat milk.', date: 'July 2, 2026' }
    ],
    tastingProfile: { sweetness: 4, acidity: 3, body: 4, aroma: 4, roast: 3 }
  },
  {
    id: 'c3',
    name: 'Sumatran Tigerwood',
    description: 'Deep, heavy, and delightfully dark. This wet-hulled forest-grown coffee boasts wild earthy undertones, rich cedar wood aromas, and an intense full-bodied presence.',
    origin: 'Aceh Gayo, Sumatra (Altitude: 1,400m)',
    roastLevel: 'Dark',
    notes: ['Dark Cocoa', 'Sandalwood', 'Clove', 'Black Cherry'],
    brewingMethod: 'Traditional Espresso / AeroPress',
    price: 17.00,
    image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=800&q=80',
    rating: 4.7,
    reviews: [
      { name: 'Robert H.', rating: 5, comment: 'Finally, a dark roast with actual depth and complexity. Earthy, rich, and extremely bold.', date: 'June 30, 2026' }
    ],
    tastingProfile: { sweetness: 2, acidity: 1, body: 5, aroma: 4, roast: 5 }
  },
  {
    id: 'c4',
    name: 'Costa Rican Honey Geisha',
    description: 'A rare and exquisite Geisha variety processed using the yellow honey method, preserving a layer of sweet mucilage during drying. Highly floral and intensely sweet.',
    origin: 'Tarrazú, Costa Rica (Altitude: 1,950m)',
    roastLevel: 'Light',
    notes: ['Honey Custard', 'Orange Blossom', 'Vanilla Pod', 'White Wine'],
    brewingMethod: 'Siphon / Kalita Wave',
    price: 26.50,
    image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=800&q=80',
    rating: 5.0,
    reviews: [
      { name: 'Mona P.', rating: 5, comment: 'Out of this world! It literally tastes like honey and orange blossoms. Exceptional craft bean.', date: 'July 7, 2026' }
    ],
    tastingProfile: { sweetness: 5, acidity: 5, body: 2, aroma: 5, roast: 1 }
  },
  {
    id: 'c5',
    name: 'Monsoon Malabar Gold',
    description: 'Exposed to the moist, warm monsoon winds of Southern India for months, these beans expand, turn pale gold, and lose almost all their natural acidity, producing an ultra-smooth espresso.',
    origin: 'Karnataka, India (Altitude: 1,100m)',
    roastLevel: 'Medium',
    notes: ['Toasted Malt', 'Leather Spice', 'Pipe Tobacco', 'Heavy Caramel'],
    brewingMethod: 'Espresso / Stovetop Moka Pot',
    price: 19.00,
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80',
    rating: 4.6,
    reviews: [
      { name: 'Marcus T.', rating: 5, comment: 'The thickest crema I have ever pulled. Absolute low-acid bliss.', date: 'July 1, 2026' }
    ],
    tastingProfile: { sweetness: 3, acidity: 1, body: 5, aroma: 3, roast: 4 }
  }
];

export const EQUIPMENT: Equipment[] = [
  {
    id: 'e1',
    name: 'Ceramic Handcrafted V60 Dripper',
    description: 'An iconic Japanese spiral-ribbed ceramic pour-over cone. Excellent heat retention and water flow-rate control for pulling brilliant fruit flavors.',
    category: 'Pour-Over',
    price: 24.00,
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80',
    usageTips: [
      'Pre-wet your paper filter with hot water to remove any paper taste.',
      'Pour in a circular motion, avoiding direct contact with the paper wall.',
      'Aim for a total extraction time of 2:30 to 3:00 minutes.'
    ],
    difficulty: 'Intermediate',
    brewingTime: '3 Mins'
  },
  {
    id: 'e2',
    name: 'Precision Gooseneck Kettle (Matte Black)',
    description: 'An elegant stainless steel electric water kettle with an ultra-fine counterbalanced gooseneck spout. Offers millimeter pour precision for stable flow rate.',
    category: 'Kettles',
    price: 95.00,
    image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=800&q=80',
    usageTips: [
      'Set temperature to 93°C (200°F) for medium-to-dark roasts, 95°C (204°F) for light roasts.',
      'Use the flow restriction to pour steady pencil-thin streams.',
      'Maintain the spout close to the coffee bed to minimize temperature drop.'
    ],
    difficulty: 'Beginner',
    brewingTime: 'Instant Heat'
  },
  {
    id: 'e3',
    name: 'Italian Copper Stovetop Moka Pot',
    description: 'A luxurious copper-plated twist on the iconic Italian stove-top espresso maker. Generates steam pressure to yield intense, rich, syrupy cups.',
    category: 'Stovetop Espresso',
    price: 48.00,
    image: 'https://images.unsplash.com/photo-1517256064527-09c53b2d0bc6?auto=format&fit=crop&w=800&q=80',
    usageTips: [
      'Fill the bottom chamber with pre-heated boiling water to avoid cooking the coffee grounds before brewing.',
      'Remove from heat immediately once the pot begins to gurgle and bubble to prevent burnt tastes.',
      'Cool the bottom of the pot under cold tap water to stop extraction instantly.'
    ],
    difficulty: 'Intermediate',
    brewingTime: '5 Mins'
  },
  {
    id: 'e4',
    name: 'Double-Walled Cherrywood French Press',
    description: 'Maintains perfect extraction temperatures with vacuum-insulated stainless steel. Accented with a handmade warm cherrywood top handle.',
    category: 'French Press',
    price: 55.00,
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&q=80',
    usageTips: [
      'Use a coarse, consistent grind size resembling kosher sea salt.',
      'Let the coffee brew for 4 minutes, then break the crust with a spoon and skim the foam before plunging.',
      'Plunge slowly and serve immediately to avoid over-extraction.'
    ],
    difficulty: 'Beginner',
    brewingTime: '4 Mins'
  },
  {
    id: 'e5',
    name: 'Conical Steel Burr Grinder',
    description: 'Features 40 precise grind settings from turkish fine to French press coarse. Professional grade 40mm hardened alloy steel burrs ensure high uniform consistency.',
    category: 'Grinders',
    price: 139.00,
    image: 'https://images.unsplash.com/photo-1508766917616-d22f3f1eea14?auto=format&fit=crop&w=800&q=80',
    usageTips: [
      'Clean burrs monthly with a soft brush to prevent rancid old coffee oil build-up.',
      'Always grind fresh right before you start heating your water.',
      'Purge a gram of coffee if changing settings drastically.'
    ],
    difficulty: 'Advanced',
    brewingTime: 'Continuous'
  }
];

export const EVENTS: CoffeeEvent[] = [
  {
    id: 'ev1',
    name: 'Aroma & Cup Cupping Masterclass',
    description: 'Learn the formal methodology used by Q-Graders worldwide to smell, evaluate, and score micro-lot coffees. You will taste 6 distinct single-origins side-by-side.',
    date: 'Saturday, July 25, 2026',
    time: '11:00 AM - 1:00 PM',
    price: 35.00,
    spacesTotal: 12,
    spacesLeft: 4,
    image: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=800&q=80',
    instructor: 'Master Roaster Lucas Vance'
  },
  {
    id: 'ev2',
    name: 'Precision Pour-Over Chemistry Class',
    description: 'Understand the physical chemistry of coffee extraction. Discover how grind size distribution, water TDS composition, turbulence, and pouring profiles change sweetness and body.',
    date: 'Wednesday, August 5, 2026',
    time: '6:30 PM - 8:30 PM',
    price: 45.00,
    spacesTotal: 10,
    spacesLeft: 2,
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80',
    instructor: 'Lead Barista Clara Winters'
  },
  {
    id: 'ev3',
    name: 'Meet the Farmer & Sustainable Trade Panel',
    description: 'A visual presentation and conversation with Miguel Ramirez, a second-generation micro-lot farmer from Costa Rica. Learn about fair micro-financing, organic honey processing, and climate resilience.',
    date: 'Friday, August 14, 2026',
    time: '7:00 PM - 9:00 PM',
    price: 15.00,
    spacesTotal: 30,
    spacesLeft: 18,
    image: 'https://images.unsplash.com/photo-1517256064527-09c53b2d0bc6?auto=format&fit=crop&w=800&q=80',
    instructor: 'Farmer Miguel Ramirez & Roastery Team'
  }
];

export const SUBSCRIPTIONS: SubscriptionLevel[] = [
  {
    id: 'sub1',
    name: 'The Casual Brewer',
    price: 18.00,
    description: 'Perfect for those who enjoy a solid, high-quality morning cup. Receive 1 bag (250g) of freshly roasted single-origin or signature house blend.',
    frequency: 'Monthly',
    benefits: [
      '1x 250g bag of your choice of roast level',
      'Freshly roasted on demand & shipped within 24 hours of roasting',
      'Standard grind profiles available',
      'Free shipping included',
      '10% off any hardware store purchases'
    ],
    popular: false
  },
  {
    id: 'sub2',
    name: 'The Coffee Explorer',
    price: 32.00,
    description: 'Our most popular package! Deepen your coffee knowledge with 2 bags (250g each) of rare rotating micro-lots with exclusive farm booklets.',
    frequency: 'Bi-Weekly',
    benefits: [
      '2x 250g bags of highly exclusive rotating single-origins',
      'Detailed tasting booklets with farm history and crop altitude profiles',
      'Custom grind profiles matching your exact brewer type',
      'Free express priority shipping',
      '15% off hardware + first-access to limited micro-lots',
      'Complimentary admission to 1 in-person cupping event'
    ],
    popular: true
  },
  {
    id: 'sub3',
    name: 'The Connoisseur Elite',
    price: 58.00,
    description: 'A true sensory journey. Receive 3 master-class bags (250g each) of competition-grade coffees, including honey-processed geishas and award-winning lots.',
    frequency: 'Weekly',
    benefits: [
      '3x 250g bags of competition-level elite coffees (Geishas, Siphons)',
      '1-on-1 virtual roast review with Master Roaster Lucas Vance',
      'Customized organic nitrogen-flushed freshness packaging',
      'Free overnight delivery',
      '20% off all brewing equipment',
      'Always-free VIP access to any shop workshop'
    ],
    popular: false
  }
];

export const SOCIAL_POSTS: SocialPost[] = [
  {
    id: 's1',
    username: '@coffeelover_dan',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
    content: 'Just brewed my first cup of Costa Rican Honey Geisha from #BeanBoutique. Literally tastes like citrus fields and wild honeycomb. Mind is blown! 🍯✨ V60 did magic.',
    likes: 84,
    commentsCount: 12,
    timestamp: '2 hours ago'
  },
  {
    id: 's2',
    username: '@brew_craft_clara',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    content: 'Setting up the bar for tonight\'s Pour-Over Precision Class at #BeanBoutique! Preparing some amazing light-roast Ethiopian Sidamo for our guest tables. Can\'t wait to meet you all! ☕🔬',
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80',
    likes: 142,
    commentsCount: 24,
    timestamp: '5 hours ago'
  },
  {
    id: 's3',
    username: '@roast_master_vance',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    content: 'Fresh pale gold raw Monsoon Malabar beans just unloaded into our main roaster. Getting them ready for that heavy-bodied tobacco & leather caramel profile we all love. Smells divine. 🍂💨 #roastery',
    image: 'https://images.unsplash.com/photo-1508766917616-d22f3f1eea14?auto=format&fit=crop&w=800&q=80',
    likes: 219,
    commentsCount: 37,
    timestamp: 'Yesterday'
  }
];
