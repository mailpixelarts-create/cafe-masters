# THE ATELIER™

## Project Classification

Parisian Artisan Café & Pâtisserie

---

# Project Vision

THE ATELIER™ is a fictional luxury café inspired by the creative districts of Paris, where pastry, coffee, craftsmanship, and fashion coexist within an editorial environment.

Rather than presenting itself as a traditional café, THE ATELIER™ feels like the studio of a master artisan. Every cup, pastry, ceramic plate, and interior detail reflects obsessive attention to craftsmanship.

The website should evoke the atmosphere of walking through an elegant Parisian atelier on a quiet morning, with natural light streaming through tall windows, handcrafted desserts arranged like sculptures, and the subtle aroma of freshly roasted coffee.

The experience is slow, cinematic, tactile, and deeply refined.

---

# Brand Positioning

Luxury Coffee

French Craftsmanship

Editorial Design

Artisan Pastry

Quiet Luxury

Contemporary Paris

---

# Brand Personality

Elegant

Creative

Sophisticated

Warm

Timeless

Minimal

Romantic

Editorial

Human

Refined

---

# Brand Story

Hidden within a restored Haussmann-era building, THE ATELIER™ celebrates craftsmanship in every form.

Coffee is roasted in small batches.

Viennoiseries are prepared before sunrise.

Ceramics are handmade by local artists.

Seasonal flowers are selected each morning.

Guests don't simply visit for coffee—they experience the beauty of slow creation.

---

# Design Philosophy

Luxury through craftsmanship.

Every visual decision should feel intentional.

The interface must resemble:

• Fashion editorials
• Luxury lookbooks
• Independent magazines
• Architectural photography
• Artisan branding

Nothing feels mass-produced.

Everything feels collected.

---

# Visual Language

Limestone

Oak

Linen

Natural Light

Cream Paper

Warm Shadows

Soft Grain

Editorial Photography

Marble

Bronze

---

# Color Palette

Canvas
#F8F4EE

Warm White
#FCFAF8

Sand
#E7DED2

Dark Coffee
#2C241F

Chocolate
#4A3A30

Bronze
#A27B5C

Muted Olive
#8C9074

Text
#202020

---

# Typography

Display

Canela

Fallback

Cormorant Garamond

---

Body

Neue Haas Grotesk

Fallback

Inter

---

Captions

IBM Plex Mono

---

# Logo Direction

Elegant serif wordmark

Wide spacing

Minimal monogram

Bronze foil aesthetic

---

# Layout System

12-column desktop grid

8-column tablet

4-column mobile

Generous white space

Editorial asymmetry

Image-first hierarchy

---

# Homepage Structure

Loader

↓

Hero

↓

Manifesto

↓

Morning Ritual

↓

Signature Coffee

↓

Seasonal Pastries

↓

The Bakery

↓

The Studio

↓

Gallery

↓

Journal

↓

Reservations

↓

Footer

---

# Hero

Height

100vh

Background

Slow cinematic video

Morning sunlight enters through Parisian windows.

A pastry chef prepares croissants.

Coffee steam rises naturally.

---

Headline

Crafted Every Morning.

Remembered Forever.

---

Subheadline

A Parisian café devoted to artisan coffee, handmade pastries, and timeless craftsmanship.

---

CTA

Discover Today's Collection

---

# Hero Motion

Video scale
1.08 → 1

Logo fade

Headline SplitType reveal

Steam particles drift upward

Cursor appears

Ambient light slowly changes

---

# Manifesto

Large editorial typography.

Minimal copy.

One oversized photograph.

Quote:

Luxury begins with patience.

---

# Morning Ritual

Timeline experience.

5 stages.

Before Sunrise

↓

Dough Preparation

↓

Coffee Roasting

↓

First Espresso

↓

Opening Doors

Each stage animates with horizontal movement.

Pinned section.

---

# Signature Coffee

Grid Layout

Espresso

Pour Over

Chemex

Cold Brew

House Blend

Each card includes

Image

Origin

Roast Level

Flavor Notes

Brew Method

---

# Seasonal Pastries

Large image cards.

Croissant

Pain au Chocolat

Lemon Tart

Madeleine

Pistachio Éclair

Hover animation reveals ingredients.

---

# The Bakery

Behind-the-scenes storytelling.

Large architecture photography.

Mixing.

Proofing.

Baking.

Finishing.

---

# The Studio

Explains handmade ceramics.

Furniture.

Interior materials.

Lighting.

Architectural sketches.

---

# Gallery

18 Editorial Images

Exterior

Entrance

Coffee

Croissants

Bread

Pastry

Counter

Interior

Lighting

Table Setting

Ceramics

Kitchen

Barista

Chef

Books

Architecture

Terrace

Closing Scene

---

# Journal

Topics

French Baking

Coffee Origins

Craftsmanship

Architecture

Travel

Design

Magazine-style cards.

---

# Reservation

Large minimal booking interface.

Elegant typography.

Bronze accents.

Microinteractions on every field.

---

# Footer

Opening Hours

Location

Instagram

Newsletter

Legal

---

# Motion Direction

Motion should feel handcrafted.

Nothing mechanical.

Every animation reflects artisan precision.

---

## Motion Stack

GSAP

Lenis

ScrollTrigger

SplitType

CSS Variables

Custom Cursor

---

## Loader

Cream background

Logo drawn using SVG path animation

Soft grain fades in

Coffee aroma particles drift upward

Screen gently dissolves into hero

Duration

3 seconds

---

## Hero Motion

Background video

Scale 1.08 → 1

Opacity

0 → 1

Headline

Character stagger

0.04 seconds

Paragraph

Fade Up

CTA

Arrow slides from left

Steam particles

Infinite upward drift

---

## Scroll Experience

Lenis smooth scrolling

Heavy inertia

Long spacing

Relaxed pacing

Every section overlaps by approximately 10%

---

## Section Reveal

Before

Opacity 0

TranslateY 100px

Blur 6px

Scale .98

After

Opacity 1

TranslateY 0

Blur 0

Scale 1

Duration

1 second

Ease

power4.out

---

## Coffee Cards

Hover

Cup image rotates

1°

Shadow deepens

Steam animation activates

Button underline grows

---

## Pastry Cards

Image zoom

1.06

Ingredient list slides upward

Background warms slightly

---

## Gallery Motion

Clip-path reveal

Mouse parallax

Caption fade

Subtle depth movement

---

## Journal Cards

Slide upward

Shadow expands

Reading arrow animates

---

## Cursor

Default

12px bronze circle

Hover

72px

Labels

VIEW

TASTE

READ

BOOK

DISCOVER

Magnetic buttons enabled

---

## Ambient Motion

Floating dust particles

Moving sunlight

Soft paper grain

Subtle lighting shifts

Steam animation

Slow shadow movement

---

## ScrollTrigger

Pinned Timeline

Pinned Bakery

Horizontal Gallery

Quote Reveal

Coffee Origins

Journal

---

## Mobile

Reduced parallax

Reduced particles

No pinned gallery

Simple fade transitions

---

# Image Prompt Library

### Hero

"A luxury Parisian artisan café interior at sunrise, limestone walls, oak furniture, fresh croissants, soft golden morning light, editorial photography, Leica M11, ultra realistic"

### Pastry

"Fresh pistachio croissant on handcrafted ceramic plate, luxury bakery styling, soft shadows, macro editorial food photography"

### Coffee

"Specialty pour-over coffee preparation in a minimalist Paris café, warm sunlight, bronze coffee equipment, cinematic realism"

### Interior

"Quiet luxury café inspired by Paris architecture, marble counter, linen textures, handmade furniture, architectural photography"

### Bakery

"French pastry chef preparing croissants before sunrise inside a premium artisan bakery, cinematic editorial lighting"

### Terrace

"Elegant Paris café terrace with bronze furniture, linen seating, coffee service, warm evening atmosphere"

---

# Technical Stack

Vite

TypeScript

SCSS

GSAP

ScrollTrigger

Lenis

SplitType

Embla Carousel

SVG Sprite System

Locomotive-style smooth interactions (via Lenis)

Vercel Deployment

---

# Performance

Lighthouse

Performance 98+

Accessibility 100

SEO 100

Best Practices 100

Images

AVIF

Lazy Loaded

Responsive Sources

GPU Accelerated Animations

---

# Awards Target

Awwwards SOTD

FWA

CSSDA

GSAP Showcase

Codrops Feature

---

# Final Experience Goal

The visitor should feel as though they have stepped inside an independent Parisian atelier where every detail—from the architecture to the coffee foam—has been crafted by hand. The digital experience should communicate warmth, elegance, and craftsmanship with the same precision as a luxury fashion editorial.