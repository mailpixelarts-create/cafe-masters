# THE EMBASSY — International Cultural Café & Diplomatic House

> A luxury International Cultural Café & Diplomatic House. The website should feel like entering a modern embassy designed by a world-class architect.

---

## Design Philosophy

**Brand Attributes:** Refined, Quiet, Intelligent, Cultured, Architectural, Editorial, Timeless

The Embassy is not merely a café — it is a living room for the world. A space where the Ambassador meets the artist, where the scholar meets the entrepreneur, where the morning espresso becomes the evening's most important conversation. The digital experience mirrors this ethos: every interaction is considered, every animation purposeful, every detail a reflection of the physical space.

---

## Tech Stack

| Technology | Purpose |
|---|---|
| **Vite** | Build tool & dev server |
| **TypeScript** | Type safety & developer experience |
| **React 18** | UI framework |
| **SCSS** | Styling with CSS custom properties |
| **GSAP** | Animation engine |
| **ScrollTrigger** | Scroll-based animations |
| **Lenis** | Smooth scrolling |
| **SplitType** | Text splitting for character/word animations |
| **Embla Carousel** | Touch-friendly carousels |

---

## Color Palette

| Token | Hex | Usage |
|---|---|---|
| Primary | `#F6F2EA` | Main background |
| Secondary | `#EFE8DD` | Card backgrounds, subtle fills |
| Dark | `#151515` | Text on light, footer, hero |
| Text | `#181818` | Body text |
| Secondary Text | `#646464` | Captions, descriptions |
| Bronze Accent | `#A67C52` | CTAs, highlights, accents |

---

## Typography

| Role | Font | Fallback |
|---|---|---|
| Display | Cormorant Garamond | Georgia, serif |
| Body | Inter | Helvetica Neue, sans-serif |
| Mono | IBM Plex Mono | Courier New, monospace |

---

## Folder Structure

```
01-the-embassy/
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tsconfig.node.json
├── README.md
└── src/
    ├── main.tsx                    # Entry point
    ├── App.tsx                     # Main app component
    ├── utils/
    │   └── constants.ts            # Brand constants & content
    ├── styles/
    │   ├── variables.scss          # Design tokens
    │   ├── global.scss             # Reset & base styles
    │   └── animations.scss         # Reusable animation classes
    ├── hooks/
    │   ├── useLenis.ts             # Smooth scroll
    │   ├── useScrollTrigger.ts     # ScrollTrigger setup
    │   └── useSplitType.ts         # Text splitting
    ├── animations/
    │   ├── hero.ts                 # Hero animations
    │   ├── loader.ts               # Loader animations
    │   ├── sections.ts             # Section reveals
    │   ├── gallery.ts              # Gallery parallax
    │   └── cursor.ts               # Custom cursor
    └── components/
        ├── Loader/                 # Architectural line-drawing loader
        ├── Navigation/             # Transparent → solid navbar
        ├── Hero/                   # 100vh hero with video bg
        ├── Manifesto/              # Editorial typography section
        ├── Architecture/           # Fullscreen imagery + stats
        ├── CoffeeProgram/          # Three-column coffee menu
        ├── ReadingRoom/            # Horizontal scroll book gallery
        ├── CulturalCalendar/       # Timeline of events
        ├── SignatureSpaces/        # Four immersive space sections
        ├── Gallery/                # Masonry layout with parallax
        ├── Journal/                # Editorial article cards
        ├── Reservation/            # Minimal booking form
        ├── Footer/                 # Institutional footer
        └── Cursor/                 # Custom bronze cursor
```

---

## Installation

```bash
# Navigate to project
cd C:\Users\norma\OneDrive\Desktop\FASHION\CAFE-MASTERS\01-the-embassy

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

---

## Key Features

- **Custom Loader** — 2.5s architectural line-drawing animation with progress bar
- **Smooth Scrolling** — Lenis-powered buttery scroll experience
- **Text Animations** — SplitType-powered character and word reveals on scroll
- **Parallax Effects** — Multi-layered parallax on images and content
- **Custom Cursor** — Bronze-accented cursor that expands on interactive elements
- **Masonry Gallery** — Responsive grid with hover zoom effects
- **Horizontal Scroll** — Reading Room book gallery with pinned horizontal scroll
- **Responsive Navigation** — Transparent navbar that solidifies on scroll, full-screen mobile menu
- **Form Validation** — Clean, minimal reservation form with proper UX

---

## Animation Principles

1. **Purposeful motion** — Every animation serves the narrative
2. **Consistent easing** — `cubic-bezier(0.16, 1, 0.3, 1)` for natural deceleration
3. **Staggered reveals** — 80ms delay between sibling elements
4. **Scroll-driven** — Animations tied to scroll position via ScrollTrigger
5. **Performance** — `will-change` hints, GPU-accelerated transforms only

---

## Credits

- **A LOOKBOOK Studio Experience**
- **© Norman James**
- **Made with ❤️ by Empathy Studio**
