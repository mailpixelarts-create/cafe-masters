export const SITE_NAME = 'THE ALTITUDE';
export const SITE_TAGLINE = 'Above the Clouds';
export const SITE_DESCRIPTION = 'A luxury mountaintop café suspended above the clouds';

export const COLORS = {
  snow: '#F9F9F7',
  granite: '#777777',
  sky: '#AFCDEB',
  deepBlue: '#28435E',
  wood: '#7D5F49',
  cloudWhite: '#FFFFFF',
  charcoal: '#1D1D1D',
} as const;

export const NAV_LINKS = [
  { label: 'Story', href: '#story' },
  { label: 'Coffee', href: '#coffee' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Observatory', href: '#observatory' },
  { label: 'Ritual', href: '#ritual' },
  { label: 'Visit', href: '#visit' },
] as const;

export const SIGNATURE_COFFEES = [
  {
    name: 'Summit Blend',
    origin: 'Ethiopia Yirgacheffe × Guatemala Antigua',
    notes: ['Jasmine', 'Dark Chocolate', 'Citrus Zest'],
    elevation: '2,200m',
    description: 'Our signature single-origin hybrid. Harvested at peak altitude where morning mist meets volcanic soil.',
    price: '$8.50',
    image: '/images/11_altitude_espresso.png',
  },
  {
    name: 'Cloud Nine',
    origin: 'Colombia Huila',
    notes: ['Caramel', 'Red Apple', 'Vanilla'],
    elevation: '1,900m',
    description: 'A bright, clean cup that tastes like sunrise through alpine glass. Light roast perfection.',
    price: '$7.80',
    image: '/images/23_cappuccino_closeup.png',
  },
  {
    name: 'Alpine Noir',
    origin: 'Sumatra Mandheling × Kenya AA',
    notes: ['Smoked Cedar', 'Blackberry', 'Dark Honey'],
    elevation: '1,600m',
    description: 'Deep, brooding, and contemplative. For those who watch storms roll in from the observatory.',
    price: '$9.20',
    image: '/images/40_coffee_beans_display.png',
  },
] as const;

export const MENU_SEASONS = [
  {
    season: 'Winter Summit',
    image: '/images/22_snowfall_interior.png',
    items: [
      { name: 'Truffle Cloud Eggs', desc: 'Soft-poached, black truffle foam, sourdough crisp', price: '$24' },
      { name: 'Alpine Fondue', desc: 'Gruyère, Emmental, white wine, mountain bread', price: '$32' },
      { name: 'Glacier Water Salmon', desc: 'Cedar-smoked, citrus beurre blanc, micro greens', price: '$38' },
      { name: 'Pine Forest Risotto', desc: 'Wild mushroom, pine nut, shaved Parmigiano', price: '$28' },
    ],
  },
  {
    season: 'Spring Thaw',
    image: '/images/26_misty_terrace_dawn.png',
    items: [
      { name: 'Asparagus Velvet', desc: 'English peas, mint oil, ricotta cloud', price: '$22' },
      { name: 'Mountain Lamb', desc: 'Herb-crusted, rosemary jus, root vegetables', price: '$42' },
      { name: 'Cloud Berry Pavlova', desc: 'Swiss meringue, crème fraîche, alpine berries', price: '$18' },
      { name: 'Wild Garlic Flatbread', desc: 'Wood-fired, mozzarella, edible flowers', price: '$20' },
    ],
  },
  {
    season: 'Autumn Ascent',
    image: '/images/33_warm_evening_candles.png',
    items: [
      { name: 'Pumpkin Bisque', desc: 'Brown butter, toasted pepitas, sage cream', price: '$18' },
      { name: 'Venison Loin', desc: 'Juniper glaze, chestnut purée, kale chips', price: '$48' },
      { name: 'Pear Tarte Tatin', desc: 'Caramelized orchard pear, vanilla bean ice cream', price: '$20' },
      { name: 'Mushroom Trio', desc: 'Chanterelle, porcini, shiitake, polenta', price: '$26' },
    ],
  },
  {
    season: 'Summer Summit',
    image: '/images/20_terrace_lifestyle.png',
    items: [
      { name: 'Chilled Cucumber Soup', desc: 'Dill, crème fraîche, micro herbs', price: '$16' },
      { name: 'Trout en Papillote', desc: 'Lemon, capers, wild herbs, mountain butter', price: '$36' },
      { name: 'Elderflower Sorbet', desc: 'Sparkling water, fresh mint, edible flowers', price: '$14' },
      { name: 'Garden Crudités', desc: 'Seasonal vegetables, hummus, herb oil', price: '$18' },
    ],
  },
] as const;

export const GALLERY_ITEMS = [
  { src: '/images/01_dawn_first_light.png', alt: 'First light hitting the glass pavilion', caption: 'First Light' },
  { src: '/images/02_clouds_sea.png', alt: 'Sea of clouds below the observatory', caption: 'Cloud Sea' },
  { src: '/images/03_interior_fireplace.png', alt: 'Warm interior with fireplace glow', caption: 'Warmth Within' },
  { src: '/images/04_coffee_pourover.png', alt: 'Artisan pour-over in morning light', caption: 'The Pour' },
  { src: '/images/05_mountains_panoramic.png', alt: 'Panoramic alpine vista', caption: 'Infinite Range' },
  { src: '/images/06_sunset_terrace.png', alt: 'Golden hour from the terrace', caption: 'Golden Hour' },
  { src: '/images/15_exterior_ridge_midday.png', alt: 'Exterior view of the ridge at midday', caption: 'Alpine Ridge' },
  { src: '/images/16_blue_hour_exterior.png', alt: 'Blue hour exterior of the glass pavilion', caption: 'Blue Hour' },
  { src: '/images/17_reading_nook.png', alt: 'Cozy reading nook with mountain view', caption: 'Quiet Corner' },
  { src: '/images/18_aerial_summit_view.png', alt: 'Aerial view of the summit cafe', caption: 'Summit Aerial' },
  { src: '/images/21_glass_reflections.png', alt: 'Mountain reflections in the glass facade', caption: 'Glass Reflections' },
  { src: '/images/24_night_glow_exterior.png', alt: 'Exterior glow at night', caption: 'Night Glow' },
  { src: '/images/28_window_contemplation.png', alt: 'Contemplation by the window', caption: 'Window View' },
  { src: '/images/29_valley_view_wide.png', alt: 'Wide valley view from the terrace', caption: 'Valley Panorama' },
  { src: '/images/31_observatory_dusk.png', alt: 'Observatory at dusk', caption: 'Observatory Dusk' },
  { src: '/images/34_luxury_coffee_service.png', alt: 'Luxury coffee service experience', caption: 'Premium Service' },
  { src: '/images/35_terrace_sunset_guests.png', alt: 'Guests enjoying sunset on the terrace', caption: 'Sunset Gathering' },
  { src: '/images/37_barista_serving_guest.png', alt: 'Barista serving a guest', caption: 'The Service' },
  { src: '/images/38_panoramic_foreground_coffee.png', alt: 'Coffee with panoramic backdrop', caption: 'Coffee & Views' },
  { src: '/images/41_dramatic_clouds_exterior.png', alt: 'Dramatic clouds around the exterior', caption: 'Dramatic Skies' },
  { src: '/images/30_coffee_grinding_station.png', alt: 'Coffee grinding station detail', caption: 'The Grind' },
  { src: '/images/39_winter_morning_interior.png', alt: 'Winter morning interior atmosphere', caption: 'Winter Morning' },
  { src: '/images/43_social_interior_scene.png', alt: 'Social scene inside the cafe', caption: 'Among Friends' },
  { src: '/images/44_steam_wand_detail.png', alt: 'Steam wand detail in action', caption: 'The Steam' },
] as const;

export const OBSERVATORY_HOTSPOTS = [
  { id: 'mont-blanc', label: 'Mont Blanc', elevation: '4,808m', x: 45, y: 35 },
  { id: 'matterhorn', label: 'Matterhorn', elevation: '4,478m', x: 62, y: 40 },
  { id: 'eiger', label: 'Eiger North Face', elevation: '3,967m', x: 28, y: 42 },
  { id: ' Jungfrau', label: 'Jungfrau', elevation: '4,158m', x: 55, y: 30 },
] as const;

export const SUSTAINABILITY_STATS = [
  { value: '100%', label: 'Renewable Energy' },
  { value: '0', label: 'Carbon Footprint' },
  { value: '85%', label: 'Water Recycled' },
  { value: '12km', label: 'Local Sourcing Radius' },
] as const;

export const TIMELINE_EVENTS = [
  { year: '2019', title: 'Vision Born', desc: 'Concept conceived during a sunrise at 3,200m', image: '/images/01_dawn_first_light.png' },
  { year: '2020', title: 'Breaking Ground', desc: 'Sustainable construction begins above the treeline', image: '/images/42_path_to_pavilion.png' },
  { year: '2021', title: 'Glass Pavilion', desc: 'The observatory structure takes shape against the sky', image: '/images/27_architectural_detail.png' },
  { year: '2022', title: 'First Pour', desc: 'THE ALTITUDE opens its doors to the world', image: '/images/19_barista_counter.png' },
  { year: '2023', title: 'Carbon Neutral', desc: 'Achieving zero-impact operations', image: '/images/12_solar_panels.png' },
  { year: '2024', title: 'Michelin Green', desc: 'Recognized for sustainable excellence', image: '/images/36_glass_dome_interior.png' },
] as const;
