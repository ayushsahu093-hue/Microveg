import desiRedTomatoesImg from '../assets/images/desi-red-tomatoes.png';
import heroBasketImg from '../assets/images/hero-basket.jpg';
import offerHarvestBoxImg from '../assets/images/offer-harvest-box.jpg';
import vegSpinachImg from '../assets/images/veg-spinach.jpg';
import vegOkraImg from '../assets/images/veg-okra.jpg';
import vegPotatoesImg from '../assets/images/veg-potatoes.jpg';
import vegOnionsImg from '../assets/images/veg-onions.jpg';
import vegCauliflowerImg from '../assets/images/veg-cauliflower.jpg';
import vegCapsicumImg from '../assets/images/veg-capsicum.jpg';
import vegCorianderImg from '../assets/images/veg-coriander.jpg';
import vegCarrotsImg from '../assets/images/veg-carrots.jpg';
import vegMethiImg from '../assets/images/veg-methi.jpg';
import vegBrinjalImg from '../assets/images/veg-brinjal.jpg';
import vegLaukiImg from '../assets/images/veg-lauki.jpg';

export const HERO_BANNER = {
  badge: 'Morning Harvest · Delivered in 4 Hours',
  title: 'Farm-Fresh Vegetables, Picked at Dawn.',
  description:
    'Shop crisp leafy greens, desi tomatoes, and seasonal Indian produce sourced directly from local farms around your neighbourhood—cleanly packed in 250g, 500g, and 1 kg packs.',
  image: heroBasketImg,
  imageAlt:
    'Woven basket overflowing with fresh Indian vegetables including tomatoes, spinach, okra, capsicum, and coriander',
};

export const STOREFRONT_CATEGORIES = [
  {
    id: 'leafy',
    title: 'Leafy Greens',
    subtitle: 'Palak, Methi, Bathua',
    image: vegSpinachImg,
    alt: 'Leafy Greens',
  },
  {
    id: 'daily',
    title: 'Daily Essentials',
    subtitle: 'Tomato, Onion, Potato',
    image: desiRedTomatoesImg,
    alt: 'Daily Essentials',
  },
  {
    id: 'gourds',
    title: 'Gourds & Pods',
    subtitle: 'Bhindi, Lauki, Tinda',
    image: vegOkraImg,
    alt: 'Gourds and Pods',
  },
  {
    id: 'roots',
    title: 'Crucifers & Roots',
    subtitle: 'Gobhi, Carrot, Radish',
    image: vegCauliflowerImg,
    alt: 'Crucifers and Roots',
  },
  {
    id: 'herbs',
    title: 'Fresh Herbs',
    subtitle: 'Dhania, Pudina, Curry',
    image: vegCorianderImg,
    alt: 'Fresh Herbs',
  },
  {
    id: 'offers',
    title: 'Family Combos',
    subtitle: 'Save up to 25%',
    image: offerHarvestBoxImg,
    alt: 'Family Combos',
    isOfferLink: true,
  },
];

export const CATEGORY_NAV_ITEMS = [
  { id: 'all', label: 'All Vegetables' },
  { id: 'leafy', label: 'Leafy Greens' },
  { id: 'daily', label: 'Daily Essentials' },
  { id: 'roots', label: 'Roots & Tubers' },
  { id: 'gourds', label: 'Gourds & Pods' },
  { id: 'herbs', label: 'Fresh Herbs' },
];

export const HARVEST_BOX_OFFER = {
  id: 'offer-box',
  name: 'Family Sabzi Harvest Box',
  headline: 'Family Sabzi Harvest Box (5 kg Assorted)',
  badge: 'Special Weekly Offer · Save ₹110',
  description:
    'Includes 1 kg Tomatoes, 1 kg Red Onions, 1 kg Potatoes, 500g Bhindi, 500g Capsicum, 500g Cauliflower, 250g Palak, and a free bunch of Desi Dhania.',
  unit: '5 kg Box',
  price: 289,
  original: 399,
  image: offerHarvestBoxImg,
  imageAlt: 'Curated harvest box filled with fresh seasonal Indian vegetables',
};

export const PRODUCTS = [
  {
    id: 'tomatoes',
    sku: 'MV-TOM-01',
    name: 'Desi Red Tomatoes',
    pdpTitle: 'Desi Red Tomatoes (Tamatar)',
    category: 'daily',
    image: desiRedTomatoesImg,
    detailImage: desiRedTomatoesImg,
    imageAlt: 'Fresh vine-ripened Desi Red Tomatoes',
    units: [
      { label: '1 kg', price: 48, original: 60 },
      { label: '500 g', price: 26, original: 32 },
      { label: '250 g', price: 15, original: 18 },
    ],
    discount: '20% OFF',
    stock: 'In Stock',
    stockDetail: 'In Stock · 18 packs left',
    taxNote: 'Inclusive of all taxes · Base rate ₹48 per kg',
    description:
      'Naturally ripened local Desi Red Tomatoes with bright tanginess and rich juice—ideal for everyday dal tadka, curries, rasam, chutneys, and fresh salads. Picked firm and blemish-free without artificial ripening agents.',
    sourcing: {
      harvested: '5:15 AM · Delivered within 4 hrs',
      origin: 'Local Partner Farm',
      storage: 'Best for 4–5 days in cool basket',
      quality: 'Triple-graded · Instant replacement',
    },
    bestseller: true,
    freshArrival: false,
    featuredInStorefront: true,
    relatedIds: ['onions', 'potatoes', 'spinach', 'coriander'],
  },
  {
    id: 'spinach',
    sku: 'MV-PAL-02',
    name: 'Organic Palak (Spinach)',
    category: 'leafy',
    image: vegSpinachImg,
    units: [
      { label: '250 g', price: 24, original: 30 },
      { label: '500 g', price: 44, original: 55 },
      { label: '1 kg', price: 82, original: 100 },
    ],
    discount: '20% OFF',
    stock: 'In Stock',
    bestseller: true,
    freshArrival: true,
    featuredInStorefront: true,
    relatedIds: ['tomatoes', 'onions', 'coriander', 'potatoes'],
  },
  {
    id: 'okra',
    sku: 'MV-BHI-03',
    name: 'Tender Green Bhindi (Okra)',
    category: 'gourds',
    image: vegOkraImg,
    units: [
      { label: '500 g', price: 36, original: 45 },
      { label: '1 kg', price: 68, original: 85 },
      { label: '250 g', price: 20, original: 25 },
    ],
    discount: '20% OFF',
    stock: 'In Stock',
    bestseller: true,
    freshArrival: true,
    featuredInStorefront: true,
    relatedIds: ['onions', 'tomatoes', 'capsicum', 'coriander'],
  },
  {
    id: 'potatoes',
    sku: 'MV-POT-04',
    name: 'Pahadi Jyoti Potatoes',
    category: 'daily',
    image: vegPotatoesImg,
    units: [
      { label: '1 kg', price: 38, original: null },
      { label: '500 g', price: 20, original: null },
    ],
    discount: null,
    stock: 'In Stock',
    bestseller: true,
    freshArrival: false,
    featuredInStorefront: true,
    relatedIds: ['onions', 'tomatoes', 'cauliflower', 'spinach'],
  },
  {
    id: 'onions',
    sku: 'MV-ONI-05',
    name: 'Nashik Red Onions',
    category: 'daily',
    image: vegOnionsImg,
    units: [
      { label: '1 kg', price: 46, original: 54 },
      { label: '500 g', price: 25, original: 30 },
    ],
    discount: '15% OFF',
    stock: 'In Stock',
    bestseller: false,
    freshArrival: false,
    featuredInStorefront: true,
    relatedIds: ['tomatoes', 'potatoes', 'coriander', 'capsicum'],
  },
  {
    id: 'cauliflower',
    sku: 'MV-GOB-06',
    name: 'Fresh White Cauliflower (Gobhi)',
    category: 'roots',
    image: vegCauliflowerImg,
    units: [
      { label: '1 pc', price: 42, original: 52 },
      { label: '500 g', price: 34, original: 42 },
    ],
    discount: '19% OFF',
    stock: 'In Stock',
    storefrontStockBadge: 'Low Stock',
    bestseller: false,
    freshArrival: true,
    featuredInStorefront: true,
    relatedIds: ['potatoes', 'tomatoes', 'carrots', 'coriander'],
  },
  {
    id: 'capsicum',
    sku: 'MV-CAP-07',
    name: 'Crisp Green & Yellow Capsicum',
    category: 'gourds',
    image: vegCapsicumImg,
    units: [
      { label: '500 g', price: 54, original: 68 },
      { label: '250 g', price: 29, original: 36 },
    ],
    discount: '21% OFF',
    stock: 'In Stock',
    bestseller: false,
    freshArrival: true,
    featuredInStorefront: true,
    relatedIds: ['onions', 'tomatoes', 'carrots', 'okra'],
  },
  {
    id: 'coriander',
    sku: 'MV-DHA-08',
    name: 'Desi Dhania (Fresh Coriander)',
    category: 'herbs',
    image: vegCorianderImg,
    units: [
      { label: '1 pc', price: 15, original: 20 },
      { label: '250 g', price: 28, original: 35 },
    ],
    discount: '25% OFF',
    stock: 'In Stock',
    bestseller: false,
    freshArrival: false,
    featuredInStorefront: true,
    relatedIds: ['tomatoes', 'onions', 'spinach', 'okra'],
  },
  {
    id: 'carrots',
    sku: 'MV-GAJ-09',
    name: 'Sweet Red Carrots (Gajar)',
    category: 'roots',
    image: vegCarrotsImg,
    units: [
      { label: '500 g', price: 32, original: 40 },
      { label: '1 kg', price: 60, original: 75 },
    ],
    discount: '20% OFF',
    stock: 'In Stock',
    bestseller: false,
    freshArrival: false,
    featuredInStorefront: false,
    relatedIds: ['cauliflower', 'potatoes', 'spinach', 'tomatoes'],
  },
  {
    id: 'methi',
    sku: 'MV-MET-10',
    name: 'Organic Methi (Fenugreek)',
    category: 'leafy',
    image: vegMethiImg,
    units: [
      { label: '250 g', price: 22, original: 28 },
      { label: '500 g', price: 40, original: 50 },
    ],
    discount: '21% OFF',
    stock: 'Out of Stock',
    bestseller: false,
    freshArrival: false,
    featuredInStorefront: false,
    relatedIds: ['potatoes', 'spinach', 'coriander', 'tomatoes'],
  },
  {
    id: 'brinjal',
    sku: 'MV-BRI-11',
    name: 'Purple Bharta Brinjal',
    category: 'gourds',
    image: vegBrinjalImg,
    units: [
      { label: '500 g', price: 34, original: null },
      { label: '1 kg', price: 64, original: null },
    ],
    discount: null,
    stock: 'In Stock',
    bestseller: false,
    freshArrival: false,
    featuredInStorefront: false,
    relatedIds: ['onions', 'tomatoes', 'coriander', 'okra'],
  },
  {
    id: 'lauki',
    sku: 'MV-LAU-12',
    name: 'Tender Bottle Gourd (Lauki)',
    category: 'gourds',
    image: vegLaukiImg,
    units: [{ label: '1 pc', price: 35, original: 44 }],
    discount: '20% OFF',
    stock: 'Out of Stock',
    bestseller: false,
    freshArrival: false,
    featuredInStorefront: false,
    relatedIds: ['tomatoes', 'onions', 'coriander', 'okra'],
  },
];

export const PRODUCT_IMAGE_MAP = {
  ...Object.fromEntries(PRODUCTS.map((p) => [p.id, p.image])),
  [HARVEST_BOX_OFFER.id]: HARVEST_BOX_OFFER.image,
};

export const TRUST_FEATURES = [
  {
    icon: 'schedule',
    title: '4-Hour Farm-to-Door',
    description:
      'Harvested at 5 AM and delivered to your doorstep the same morning without warehouse delays.',
  },
  {
    icon: 'verified',
    title: 'Hand-Graded Quality',
    description:
      'Every batch is triple-checked for ripeness, crispness, and accurate pack weight.',
  },
  {
    icon: 'currency_rupee',
    title: 'Fair Mandi Pricing',
    description:
      'Direct farm partnerships mean better earnings for growers and honest daily prices for you.',
  },
  {
    icon: 'autorenew',
    title: 'Instant Replacement',
    description:
      'Not happy with a single tomato or bunch of palak? Get an instant refund or replacement.',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      '"The palak and dhania arrive crisp with morning dew—never wilted like supermarket bags. My 7 AM slot always arrives right on time."',
    author: 'Ananya Deshmukh',
    meta: 'Verified Buyer',
  },
  {
    quote:
      '"Being able to pick 250g or 500g packs for smaller sabzi portions saves so much food waste in our two-person home."',
    author: 'Rohan Kulkarni',
    meta: 'Verified Buyer',
  },
  {
    quote:
      '"Transparent pricing, tender bhindi every single week, and the Family Harvest Box makes Sunday meal prep effortless."',
    author: 'Meera Iyer',
    meta: 'Verified Buyer',
  },
];

export const INITIAL_CART_ITEMS = [
  {
    id: 'tomatoes',
    name: 'Desi Red Tomatoes',
    unit: '1 kg',
    price: 48,
    qty: 1,
    image: desiRedTomatoesImg,
  },
  {
    id: 'spinach',
    name: 'Organic Palak (Spinach)',
    unit: '250 g',
    price: 24,
    qty: 1,
    image: vegSpinachImg,
  },
];
