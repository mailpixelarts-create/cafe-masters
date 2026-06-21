export const SITE = {
  name: 'THE EMBASSY',
  tagline: 'International Cultural Café & Diplomatic House',
  headline: 'A House For Coffee, Culture, And Conversation.',
  description: 'A luxury International Cultural Café & Diplomatic House where the world meets over exceptional coffee and meaningful dialogue.',
} as const;

export const NAV_LINKS = [
  { label: 'Manifesto', href: '#manifesto' },
  { label: 'Spaces', href: '#spaces' },
  { label: 'Coffee', href: '#coffee' },
  { label: 'Reading Room', href: '#reading-room' },
  { label: 'Calendar', href: '#calendar' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Journal', href: '#journal' },
  { label: 'Reserve', href: '#reservation' },
] as const;

export const COFFEE_PROGRAM = [
  {
    name: 'The Ambassador',
    origin: 'Ethiopia · Yirgacheffe',
    notes: 'Jasmine, bergamot, stone fruit',
    price: '6.50',
    description: 'A single-origin pour-over that speaks to the diplomatic soul. Bright, floral, and elegantly complex — served in a ceramic cup from a Kyoto artisan.',
  },
  {
    name: 'The Consulate',
    origin: 'Colombia · Huila',
    notes: 'Caramel, walnut, dark chocolate',
    price: '5.80',
    description: 'Our house espresso blend. Rich and full-bodied with a lingering sweetness that invites conversation. The foundation of every diplomatic encounter.',
  },
  {
    name: 'The Attaché',
    origin: 'Guatemala · Antigua',
    notes: 'Spice,烟熏, cocoa nib',
    price: '6.20',
    description: 'A bold, smoky preparation inspired by traditional methods. For those who appreciate depth and character in every cup.',
  },
] as const;

export const SIGNATURE_SPACES = [
  {
    name: 'The Grand Hall',
    subtitle: 'Main Café & Social Hub',
    description: 'A soaring double-height space with brass fixtures, walnut panelling, and a 12-metre marble bar. The beating heart of The Embassy.',
    capacity: '120 guests',
  },
  {
    name: 'The Library',
    subtitle: 'Reading Room & Study',
    description: 'Floor-to-ceiling shelves housing 3,000 curated volumes on culture, architecture, and diplomacy. Wingback chairs, green leather, silence.',
    capacity: '40 guests',
  },
  {
    name: 'The Garden',
    subtitle: 'Courtyard & Terrace',
    description: 'An open-air atrium with mature olive trees, travertine floors, and a reflecting pool. Seasonal dining under the sky.',
    capacity: '80 guests',
  },
  {
    name: 'The Salon',
    subtitle: 'Private Events & Salons',
    description: 'An intimate salon for cultural gatherings, book launches, and diplomatic receptions. Velvet drapes, crystal chandeliers, absolute discretion.',
    capacity: '60 guests',
  },
] as const;

export const JOURNAL_ENTRIES = [
  {
    title: 'The Art of the Slow Morning',
    excerpt: 'Why the first hour of your day deserves the same reverence as the last. A manifesto on mornings, coffee, and the rituals that shape us.',
    date: 'March 15, 2025',
    category: 'Culture',
    readTime: '5 min read',
  },
  {
    title: 'Kyoto Ceramics: A Conversation',
    excerpt: 'We sit with master ceramist Yuki Tanaka to discuss the philosophy of wabi-sabi and the cups that hold our most important conversations.',
    date: 'February 28, 2025',
    category: 'Craft',
    readTime: '8 min read',
  },
  {
    title: 'From Seed to Cup: The Yirgacheffe Journey',
    excerpt: 'Following the path of our Ambassador blend from the highlands of Ethiopia to the brass taps of The Embassy. A story of terroir and translation.',
    date: 'January 12, 2025',
    category: 'Coffee',
    readTime: '6 min read',
  },
] as const;

export const EVENTS = [
  {
    title: 'Diplomatic Conversations',
    subtitle: 'Monthly Salon Series',
    date: 'Every First Thursday',
    description: 'An evening of intellectual exchange featuring guest speakers from diplomacy, architecture, and the arts.',
    time: '7:00 PM — 9:30 PM',
  },
  {
    title: 'Ceramic Workshop',
    subtitle: 'With Yuki Tanaka',
    date: 'March 22, 2025',
    description: 'A hands-on workshop exploring the ancient art of Japanese tea ceremony ceramics.',
    time: '2:00 PM — 5:00 PM',
  },
  {
    title: 'Jazz & Espresso Night',
    subtitle: 'Live Performance',
    date: 'Every Friday',
    description: 'Live jazz ensemble performances paired with our signature espresso flight.',
    time: '8:00 PM — 11:00 PM',
  },
  {
    title: 'Book Launch',
    subtitle: 'The Architecture of Silence',
    date: 'April 8, 2025',
    description: 'An intimate evening celebrating the release of a new monograph on sacred architecture.',
    time: '6:30 PM — 8:30 PM',
  },
] as const;
