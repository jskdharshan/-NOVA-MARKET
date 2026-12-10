export const IMAGES = {
  heroBundle: '/images/hero-bundle.jpg',
  fashion: '/images/fashion-sneakers.jpg',
  electronics: '/images/electronics-headphones.jpg',
  beauty: '/images/beauty-serum.jpg',
  home: '/images/home-lamp.jpg',
  accessories: '/images/accessories-sunglasses.jpg',
  lifestyle: '/images/lifestyle-backpack.jpg',
  smartwatch: '/images/smartwatch.jpg',
  perfume: '/images/perfume-amber.jpg',
  editorial: '/images/editorial-collection.jpg',
  ananya: '/images/avatar-ananya.jpg',
  rohan: '/images/avatar-rohan.jpg',
  meera: '/images/avatar-meera.jpg',
};

export const CATEGORIES = [
  { id: 'fashion', name: 'Fashion', alt: 'Fashion and Clothing', itemsCount: 124, image: IMAGES.fashion },
  { id: 'electronics', name: 'Electronics', alt: 'Electronics and Gadgets', itemsCount: 86, image: IMAGES.electronics },
  { id: 'beauty', name: 'Beauty', alt: 'Beauty and Personal Care', itemsCount: 64, image: IMAGES.beauty },
  { id: 'home', name: 'Home & Living', alt: 'Home and Living', itemsCount: 92, image: IMAGES.home },
  { id: 'accessories', name: 'Accessories', alt: 'Accessories', itemsCount: 78, image: IMAGES.accessories },
  { id: 'lifestyle', name: 'Lifestyle', alt: 'Lifestyle Products', itemsCount: 53, image: IMAGES.lifestyle },
];

export const TRENDING_PRODUCTS = [
  {
    id: 'nova-pulse-anc',
    name: 'Nova Pulse ANC',
    subtitle: 'Wireless Studio Headphones',
    variant: 'Midnight Navy',
    price: 8499,
    originalPrice: 11999,
    rating: '4.9',
    reviews: 418,
    badge: { text: '29% OFF', tone: 'coral' },
    image: IMAGES.electronics,
    alt: 'Nova Pulse ANC Headphones',
  },
  {
    id: 'aerostride-velocity',
    name: 'AeroStride Velocity',
    subtitle: 'Knit Lifestyle Sneakers',
    variant: 'UK 9',
    price: 5299,
    originalPrice: 6999,
    rating: '4.8',
    reviews: 294,
    badge: { text: 'NEW', tone: 'mint' },
    image: IMAGES.fashion,
    alt: 'AeroStride Velocity Sneakers',
  },
  {
    id: 'chrono-titan-s2',
    name: 'Chrono Titan S2',
    subtitle: 'AMOLED Titanium Smartwatch',
    variant: 'Titanium Grey',
    price: 12999,
    originalPrice: 15999,
    rating: '4.9',
    reviews: 512,
    badge: { text: '20% OFF', tone: 'coral' },
    image: IMAGES.smartwatch,
    alt: 'Chrono Titan Smartwatch',
  },
  {
    id: 'solstice-amber-edp',
    name: 'Solstice Amber EDP',
    subtitle: '100ml Artisan Fragrance',
    variant: '100ml',
    price: 3399,
    originalPrice: 3999,
    rating: '4.8',
    reviews: 187,
    badge: { text: '15% OFF', tone: 'coral' },
    image: IMAGES.perfume,
    alt: 'Solstice Amber Eau de Parfum',
  },
];

export const BEST_SELLERS = [
  {
    id: 'halo-desk-lamp',
    name: 'Halo Desk Lamp',
    subtitle: 'Warm-dimming aluminum',
    variant: 'Brushed Silver',
    price: 4199,
    image: IMAGES.home,
    alt: 'Halo Sculptural Desk Lamp',
    tag: 'BEST SELLER',
  },
  {
    id: 'transit-pro-pack',
    name: 'Transit Pro Pack',
    subtitle: '22L weatherproof nylon',
    variant: 'Obsidian',
    price: 3799,
    image: IMAGES.lifestyle,
    alt: 'Transit Pro Commuter Pack',
    tag: 'BEST SELLER',
  },
  {
    id: 'hydramint-serum',
    name: 'HydraMint Serum',
    subtitle: 'Niacinamide + Hyaluronic',
    variant: '30ml',
    price: 1299,
    image: IMAGES.beauty,
    alt: 'HydraMint Barrier Serum',
    tag: 'BEST SELLER',
  },
  {
    id: 'verve-polarized',
    name: 'Verve Polarized',
    subtitle: 'UV400 Italian acetate',
    variant: 'Tortoise',
    price: 2499,
    image: IMAGES.accessories,
    alt: 'Verve Geometric Sunglasses',
    tag: 'BEST SELLER',
  },
];

export const NEW_ARRIVALS = [
  {
    id: 'aerostride-velocity',
    name: 'AeroStride Velocity',
    subtitle: 'Cloud-foam midsole',
    variant: 'UK 9',
    price: 5299,
    image: IMAGES.fashion,
    alt: 'AeroStride Velocity',
    tag: 'JUST LANDED',
  },
  {
    id: 'chrono-titan-s2',
    name: 'Chrono Titan S2',
    subtitle: '14-day battery',
    variant: 'Titanium Grey',
    price: 12999,
    image: IMAGES.smartwatch,
    alt: 'Chrono Titan S2',
    tag: 'JUST LANDED',
  },
];

export const ALL_PRODUCTS = [
  ...TRENDING_PRODUCTS,
  ...BEST_SELLERS,
];

export const VALUE_PROPS = [
  {
    icon: 'verified_user',
    title: 'Secure Payments',
    description: '256-bit encrypted UPI & cards',
  },
  {
    icon: 'local_shipping',
    title: 'Fast Delivery',
    description: '24–48h across 14,000+ pincodes',
  },
  {
    icon: 'assignment_return',
    title: 'Easy Returns',
    description: '14-day hassle-free pickup',
  },
  {
    icon: 'workspace_premium',
    title: 'Genuine Products',
    description: '100% direct-from-brand quality',
  },
  {
    icon: 'support_agent',
    title: 'Customer Support',
    description: '7-day concierge in 6 languages',
    colSpan: true,
  },
];

export const TESTIMONIALS = [
  {
    name: 'Ananya Verma',
    meta: 'Bengaluru • 5.0 ★',
    quote:
      '"Ordered the Nova Pulse ANC headphones in Bengaluru at 11 AM and had them on my desk the next morning. Build quality feels effortlessly premium."',
    avatar: IMAGES.ananya,
  },
  {
    name: 'Rohan Kulkarni',
    meta: 'Mumbai • 5.0 ★',
    quote:
      '"The AeroStride sneakers are my daily commute staple in Mumbai. Super breathable and the exchange process for half a size up took two clicks."',
    avatar: IMAGES.rohan,
  },
  {
    name: 'Meera Nair',
    meta: 'Kochi • 4.9 ★',
    quote:
      '"Finally a direct-to-consumer store where every single item is curated, authentic, and arrives in recyclable packaging."',
    avatar: IMAGES.meera,
  },
];

export const INITIAL_CART_ITEMS = [
  {
    id: 'nova-pulse-anc',
    name: 'Nova Pulse ANC',
    variant: 'Midnight Navy',
    price: 8499,
    quantity: 1,
    image: IMAGES.electronics,
  },
  {
    id: 'aerostride-velocity',
    name: 'AeroStride Velocity',
    variant: 'UK 9',
    price: 5299,
    quantity: 1,
    image: IMAGES.fashion,
  },
];

export const INITIAL_WISHLIST_IDS = [
  'nova-pulse-anc',
  'chrono-titan-s2',
  'solstice-amber-edp',
];

export function formatINR(amount) {
  return `₹${amount.toLocaleString('en-IN')}`;
}
