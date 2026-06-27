export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string;
  category: 'Fashion' | 'Tech' | 'Lifestyle';
  price: number;
  images: string[];
  rating: number;
  reviewsCount: number;
  specs: Record<string, string>;
  features: string[];
  sizeOptions?: string[];
  colorOptions?: { name: string; hex: string }[];
  stock: number;
  featured?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  total: number;
  status: 'Processing' | 'Shipped' | 'Out for Delivery' | 'Delivered';
  name: string;
  email: string;
  shippingAddress: string;
  trackingNumber: string;
}

export interface Coupon {
  code: string;
  discountPercentage: number;
  description: string;
}

export const INITIAL_COUPONS: Coupon[] = [
  { code: 'LUX20', discountPercentage: 20, description: '20% off for new luxury collection launch' },
  { code: 'ELITE50', discountPercentage: 50, description: 'Exclusive 50% off for elite VIP members' },
  { code: 'FIRST10', discountPercentage: 10, description: 'Welcome offer: 10% off your first purchase' },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Aurelia Chronograph',
    tagline: 'Precision engineered platinum timepiece',
    description: 'A masterpiece of horology, crafted with a pure platinum case, sapphire glass, and a bespoke automatic movement.',
    longDescription: 'The Aurelia Chronograph represents the absolute pinnacle of luxury watchmaking. Hand-assembled over 120 hours, it features a 41mm platinum case, an open-heart dial revealing the tourbillon movement, and a hand-stitched alligator leather strap. Resistant up to 50 meters, it combines sports chronograph precision with royal aesthetics. Inspired by high-end automotive design, the dial has a subtle silver sunburst finish.',
    category: 'Lifestyle',
    price: 12500,
    images: ['/images/luxury_watch.png'],
    rating: 4.9,
    reviewsCount: 28,
    specs: {
      'Case Material': 'Pure 950 Platinum',
      'Movement': 'Automatic Caliber LX-99 (72h reserve)',
      'Glass': 'Scratch-resistant Sapphire Crystal',
      'Strap': 'Black Alligator Leather with Platinum Clasp',
      'Water Resistance': '5 ATM (50 meters)',
    },
    features: [
      'Self-winding automatic movement',
      'Exposed tourbillon on the dial',
      'Hand-finished polishing with silver accents',
      'Limited production (100 pieces worldwide)',
    ],
    colorOptions: [
      { name: 'Platinum Silver', hex: '#E5E5E7' },
      { name: 'Obsidian Black', hex: '#1C1C1E' },
    ],
    stock: 8,
    featured: true,
  },
  {
    id: 'p2',
    name: 'Omnis Titanium Headphones',
    tagline: 'Immersive sound enclosed in aerospace titanium',
    description: 'Studio-grade acoustic audio performance with active noise cancellation and custom-milled titanium earcups.',
    longDescription: 'Engineered for audiophiles who demand flawless design alongside reference-level acoustics. The Omnis features 40mm custom beryllium drivers suspended inside resonance-free titanium earcups. Wrapped in premium full-grain leather, the memory-foam cushions offer supreme comfort. Equipped with hybrid active noise cancellation, high-resolution audio codecs, and a 45-hour battery life.',
    category: 'Tech',
    price: 1200,
    images: ['/images/luxury_audio.png'],
    rating: 4.8,
    reviewsCount: 42,
    specs: {
      'Drivers': '40mm Custom Beryllium Dynamic',
      'Frequency Response': '5Hz - 40kHz',
      'Connectivity': 'Bluetooth 5.3 & Ultra-Low Latency USB-C',
      'Battery Life': 'Up to 45 Hours (ANC off)',
      'Weight': '310 grams',
    },
    features: [
      'Active Noise Cancellation (ANC) with transparency mode',
      'Machined aerospace-grade titanium skeleton',
      'Zero-pressure headband with premium lambskin leather',
      'Smart sensor auto-pause on removal',
    ],
    colorOptions: [
      { name: 'Space Gray', hex: '#3A3A3C' },
      { name: 'Brushed Silver', hex: '#AEAEB2' },
    ],
    stock: 15,
    featured: true,
  },
  {
    id: 'p3',
    name: 'Helios Matte Sunglasses',
    tagline: 'Handcrafted titanium aviators with polarized optics',
    description: 'Sleek, lightweight titanium frames finished in deep matte black, featuring advanced polarized Carl Zeiss lenses.',
    longDescription: 'The Helios Sunglasses redefine high-fashion eyewear. Engineered with pure Japanese titanium frames, they are incredibly light yet virtually indestructible. The custom hinges are designed for a lifelong smooth movement. Lenses are engineered by Carl Zeiss, providing 100% UVA/UVB protection, high contrast, and hydro-phobic coating to resist smudges and rain.',
    category: 'Fashion',
    price: 450,
    images: ['/images/luxury_glasses.png'],
    rating: 4.7,
    reviewsCount: 19,
    specs: {
      'Frame': '100% Japanese Titanium',
      'Lenses': 'Carl Zeiss Polarized CR-39',
      'UV Protection': 'UV400 (100% protection)',
      'Hinge': 'Bespoke 5-barrel gold-plated hinge',
    },
    features: [
      'Ultra-lightweight frame (18g)',
      'Matte black finish with subtle logo engravings',
      'Carl Zeiss anti-reflective and water-repellent coating',
      'Includes premium leather case and polishing cloth',
    ],
    stock: 24,
    featured: true,
  },
  {
    id: 'p4',
    name: 'Sartorial Cashmere Trenchcoat',
    tagline: 'Pure Italian cashmere tailoring',
    description: 'Double-breasted trenchcoat tailored from 100% Loro Piana cashmere. Handcrafted in Milan.',
    longDescription: 'Wrap yourself in the absolute softness of pure Italian cashmere. Tailored using heritage techniques in our Milan atelier, this double-breasted trenchcoat features an structured shoulder line, horn buttons, and a removable waist belt. The fabric is treated with a storm-system shield to resist light rain and wind while remaining incredibly breathable.',
    category: 'Fashion',
    price: 3400,
    images: ['/images/luxury_apparel.png'],
    rating: 4.9,
    reviewsCount: 14,
    specs: {
      'Material': '100% Loro Piana Cashmere',
      'Lining': '100% Cupro Silk',
      'Buttons': 'Genuine Buffalo Horn',
      'Fit': 'Tailored slim-fit silhouette',
      'Care': 'Professional Dry Clean Only',
    },
    features: [
      'Luxuriously soft Loro Piana cashmere fiber',
      'Double-breasted front closure with storm flap',
      'Hand-finished pick stitching along the lapels',
      'Inner security pockets tailored for luxury smartphones',
    ],
    sizeOptions: ['XS', 'S', 'M', 'L', 'XL'],
    colorOptions: [
      { name: 'Camel Gold', hex: '#C5A880' },
      { name: 'Nero Black', hex: '#0B0B0C' },
    ],
    stock: 5,
    featured: false,
  },
  {
    id: 'p5',
    name: 'Monolith Leather Duffle',
    tagline: 'Vachetta leather weekender with modular storage',
    description: 'A timeless travel companion crafted from full-grain Tuscan leather and brushed steel hardware.',
    longDescription: 'The Monolith Duffle is designed for the discerning traveler. Handcrafted from organically tanned Tuscan Vachetta leather, it develops a beautiful golden patina over time. It opens wide with a premium YKK Excella zipper to reveal a luxurious lining, featuring dedicated padded compartments for a 16-inch laptop, tablets, travel documents, and a ventilated shoe garage.',
    category: 'Lifestyle',
    price: 1800,
    images: ['/images/luxury_bag.png'],
    rating: 4.9,
    reviewsCount: 31,
    specs: {
      'Leather': 'Full-grain Tuscan Vachetta Leather',
      'Hardware': 'Solid brushed stainless steel',
      'Dimensions': '52cm x 28cm x 25cm (Carry-on approved)',
      'Capacity': '42 Liters',
    },
    features: [
      'Removable, padded ergonomic shoulder strap',
      'Structured base with steel protective feet',
      'Ventilated side compartment for luxury shoes',
      'Padded laptop sleeve with secure magnetic tab',
    ],
    colorOptions: [
      { name: 'Cognac Gold', hex: '#8F6647' },
      { name: 'Midnight Onyx', hex: '#1C1C1E' },
    ],
    stock: 10,
    featured: true,
  },
];
