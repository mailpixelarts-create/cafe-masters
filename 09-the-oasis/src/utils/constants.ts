export const COLORS = {
  sand: '#E7D8BE',
  dune: '#C8A97E',
  terracotta: '#B56A44',
  stone: '#F5F1EA',
  oasisGreen: '#4B7F67',
  charcoal: '#1A1A1A',
  white: '#FEFDFB',
  black: '#0A0A0A',
} as const;

export const NAV_LINKS = [
  { label: 'Our Story', href: '#story' },
  { label: 'Signature', href: '#signature' },
  { label: 'Garden', href: '#garden' },
  { label: 'Journey', href: '#journey' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reserve', href: '#reservation' },
] as const;

export const SIGNATURE_DRINKS = [
  {
    name: 'Sahara Espresso',
    description: 'Double-shot espresso infused with cardamom and served over a sphere of frozen date syrup. A bold journey through North African flavors.',
    price: '$8.50',
    ingredients: ['Single-origin Ethiopian beans', 'Green cardamom', 'Date syrup sphere', 'Orange zest'],
    image: '/the-oasis-images/01-sahara-espresso.jpg',
  },
  {
    name: 'Mirage Latte',
    description: 'Oat milk latte with saffron threads and a whisper of rose water. The taste of a desert oasis at golden hour.',
    price: '$9.00',
    ingredients: ['Premium saffron threads', 'Persian rose water', 'Oat milk', 'Raw honey'],
    image: '/the-oasis-images/02-mirage-latte.jpg',
  },
  {
    name: 'Dune Cold Brew',
    description: '24-hour steeped cold brew with coconut foam and a dusting of cinnamon sand. Refreshing as a desert breeze.',
    price: '$7.50',
    ingredients: ['Colombian cold brew', 'Coconut cream foam', 'Ceylon cinnamon', 'Vanilla bean'],
    image: '/the-oasis-images/03-dune-cold-brew.jpg',
  },
  {
    name: 'Oasis Matcha',
    description: 'Ceremonial grade matcha whisked with pistachio milk and topped with a crystallized honeycomb shard.',
    price: '$10.00',
    ingredients: ['Uji matcha', 'Pistachio milk', 'Honeycomb shard', 'Edible gold leaf'],
    image: '/the-oasis-images/04-oasis-matcha.jpg',
  },
] as const;

export const GALLERY_IMAGES = [
  { src: '/the-oasis-images/05-golden-hour-arches.jpg', alt: 'Golden hour through travertine arches', category: 'Architecture' },
  { src: '/the-oasis-images/06-pour-over-ritual.jpg', alt: 'Pour-over coffee ritual', category: 'Coffee' },
  { src: '/the-oasis-images/07-latte-art-ceramic.jpg', alt: 'Latte art in ceramic cup', category: 'Coffee' },
  { src: '/the-oasis-images/08-desert-interior.jpg', alt: 'Desert-inspired interior', category: 'Interior' },
  { src: '/the-oasis-images/09-sand-texture.jpg', alt: 'Sunlight on sand texture', category: 'Texture' },
  { src: '/the-oasis-images/10-artisan-pastry.jpg', alt: 'Artisan pastry display', category: 'Food' },
  { src: '/the-oasis-images/11-palm-shadows.jpg', alt: 'Palm shadows on wall', category: 'Nature' },
  { src: '/the-oasis-images/12-morning-coffee-ritual.jpg', alt: 'Morning coffee ritual', category: 'Coffee' },
  { src: '/the-oasis-images/13-travertine-wall.jpg', alt: 'Travertine wall detail', category: 'Architecture' },
  { src: '/the-oasis-images/14-desert-panorama.jpg', alt: 'Desert landscape panorama', category: 'Nature' },
  { src: '/the-oasis-images/15-minimalist-seating.jpg', alt: 'Minimalist cafe seating', category: 'Interior' },
  { src: '/the-oasis-images/16-tent-golden-hour.jpg', alt: 'Tent at golden hour', category: 'Nature' },
  { src: '/the-oasis-images/17-dining-atmosphere.jpg', alt: 'Dining atmosphere', category: 'Interior' },
  { src: '/the-oasis-images/18-hero-desert-oasis-dawn.jpg', alt: 'Desert oasis at dawn', category: 'Nature' },
  { src: '/the-oasis-images/19-coffee-journey-timeline.jpg', alt: 'Coffee journey timeline', category: 'Coffee' },
] as const;

export const COFFEE_JOURNEY_STEPS = [
  {
    title: 'Seed',
    subtitle: 'Origin',
    description: 'Hand-selected heirloom varietals from Ethiopia\'s birthplace of coffee. Each seed carries millennia of flavor potential.',
    icon: '🌱',
  },
  {
    title: 'Farm',
    subtitle: 'Cultivation',
    description: 'Grown in volcanic soil at 1,800m elevation, nurtured by equatorial sun and mountain mist in shade-grown forests.',
    icon: '🏔️',
  },
  {
    title: 'Roast',
    subtitle: 'Transformation',
    description: 'Small-batch roasted in our cast-iron drum roaster. Each profile developed over 200 test batches to unlock peak flavor.',
    icon: '🔥',
  },
  {
    title: 'Brew',
    subtitle: 'Ritual',
    description: 'Precise extraction at 93°C with mineral-balanced water. Every cup brewed to order with ceremonial attention.',
    icon: '☕',
  },
  {
    title: 'Cup',
    subtitle: 'Experience',
    description: 'Served in handmade ceramic vessels. The final moment where earth, craft, and intention unite in your hands.',
    icon: '🏺',
  },
] as const;

export const RESERVATION_TIME_SLOTS = [
  '7:00 AM', '7:30 AM', '8:00 AM', '8:30 AM', '9:00 AM', '9:30 AM',
  '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM',
  '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM',
  '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM',
  '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM',
] as const;

export const RESERVATION_GUESTS = [1, 2, 3, 4, 5, 6, 7, 8] as const;
