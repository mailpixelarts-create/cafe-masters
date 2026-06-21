export const SITE_NAME = 'THE NOIR';
export const SITE_TAGLINE = 'Underground Coffee Lounge';
export const SITE_DESCRIPTION = 'A cinematic underground coffee lounge. Darkness, reflections, jazz, velvet, brass and espresso.';

export const NAV_LINKS = [
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'Coffee', href: '#signature-coffee' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Jazz', href: '#jazz' },
  { label: 'Menu', href: '#menu' },
  { label: 'Rooms', href: '#rooms' },
  { label: 'Lab', href: '#lab' },
  { label: 'Reserve', href: '#reservations' },
];

export const SIGNATURE_COFFEES = [
  {
    name: 'The Obsidian',
    origin: 'Ethiopian Yirgacheffe',
    notes: 'Dark chocolate, blackberry, smoky finish',
    description: 'Our signature single origin. Intense, brooding, unforgettable.',
    price: '18',
    intensity: 5,
  },
  {
    name: 'Velvet Noir',
    origin: 'Colombian Supremo',
    notes: 'Caramel, toasted walnut, midnight jasmine',
    description: 'Smooth as a jazz melody. Rich, layered, endlessly complex.',
    price: '16',
    intensity: 4,
  },
  {
    name: 'The Brass',
    origin: 'Guatemala Antigua',
    notes: 'Brown sugar, citrus peel, cedar',
    description: 'Bold and golden. A tribute to the golden age of espresso.',
    price: '15',
    intensity: 4,
  },
  {
    name: 'Smoke Signal',
    origin: 'Sumatra Mandheling',
    notes: 'Tobacco, dark earth, burnt caramel',
    description: 'Smoke and mirrors. Earthy, wild, untamed.',
    price: '17',
    intensity: 5,
  },
  {
    name: 'Parisian Dawn',
    origin: 'Kenyan AA',
    notes: 'Grapefruit, black tea, jasmine',
    description: 'Bright and delicate. A morning ritual for the discerning.',
    price: '14',
    intensity: 3,
  },
  {
    name: 'Midnight Espresso',
    origin: 'Brazilian Santos Blend',
    notes: 'Dark cocoa, roasted almond, molasses',
    description: 'The classic. Pure, concentrated, timeless.',
    price: '12',
    intensity: 5,
  },
];

export const JAZZ_SESSIONS = [
  {
    date: 'Every Friday',
    artist: 'The Midnight Quartet',
    time: '9:00 PM — 12:00 AM',
    type: 'Live Jazz',
  },
  {
    date: 'Every Saturday',
    artist: 'Luna Brass Ensemble',
    time: '8:00 PM — 11:00 PM',
    type: 'Jazz & Soul',
  },
  {
    date: 'Wednesdays',
    artist: 'Vinyl Sessions',
    time: '7:00 PM — 10:00 PM',
    type: 'Curated Vinyl',
  },
  {
    date: 'First Thursday',
    artist: 'Guest Artist Series',
    time: '9:00 PM — 11:30 PM',
    type: 'Experimental Jazz',
  },
];

export const MENU_CATEGORIES = [
  {
    title: 'Espresso',
    items: [
      { name: 'Noir Espresso', price: '5' },
      { name: 'Double Obsidian', price: '7' },
      { name: 'Macchiato D\'Oro', price: '6' },
      { name: 'Cortado Noir', price: '6' },
    ],
  },
  {
    title: 'Pour Over',
    items: [
      { name: 'Chemex Ritual', price: '9' },
      { name: 'V60 Ceremony', price: '8' },
      { name: 'Siphon Experience', price: '12' },
    ],
  },
  {
    title: 'Specialty',
    items: [
      { name: 'The Velvet Fog', price: '14' },
      { name: 'Brass Tonic', price: '13' },
      { name: 'Smoked Cold Brew', price: '11' },
      { name: 'The Noir Affogato', price: '12' },
    ],
  },
  {
    title: 'Libations',
    items: [
      { name: 'Midnight Martini', price: '18' },
      { name: 'Espresso Negroni', price: '20' },
      { name: 'Brass Old Fashioned', price: '19' },
      { name: 'The Smoke Show', price: '22' },
    ],
  },
];

export const PRIVATE_ROOMS = [
  {
    name: 'The Vault',
    capacity: '2–4 guests',
    description: 'Intimate and impenetrable. Perfect for whispered conversations.',
    features: ['Personal barista', 'Custom playlist', 'Temperature control'],
  },
  {
    name: 'The Parlor',
    capacity: '6–10 guests',
    description: 'Velvet walls, brass fixtures, and a private jazz trio.',
    features: ['Live music option', 'Full bar access', 'Private terrace'],
  },
  {
    name: 'The Cellar',
    capacity: '12–20 guests',
    description: 'Beneath the surface. An underground sanctuary for the bold.',
    features: ['Full event setup', 'Chef\'s table', 'Wine cellar access'],
  },
];

export const COFFEE_LAB_METHODS = [
  {
    name: 'Chemex',
    time: '6–8 min',
    description: 'The slow ritual. Paper-filtered clarity meets full-bodied depth.',
    temperature: '93°C',
    ratio: '1:15',
  },
  {
    name: 'V60',
    time: '3–4 min',
    description: 'Precision meets artistry. Every pour tells a story.',
    temperature: '92°C',
    ratio: '1:16',
  },
  {
    name: 'Espresso',
    time: '25–30 sec',
    description: 'Pure extraction. Twenty-five seconds of controlled intensity.',
    temperature: '93°C',
    ratio: '1:2',
  },
  {
    name: 'Aeropress',
    time: '2–3 min',
    description: 'Versatile and experimental. The scientist\'s instrument.',
    temperature: '85°C',
    ratio: '1:12',
  },
];
