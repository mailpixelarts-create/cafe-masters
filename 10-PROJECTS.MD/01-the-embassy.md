# THE EMBASSY™

## Project Classification

International Cultural Café & Diplomatic House

---

## Project Vision

THE EMBASSY™ is not a café.

It is a fictional cultural institution disguised as a café.

Visitors arrive expecting coffee.

They discover architecture, literature, exhibitions, design conversations, seasonal rituals, and curated experiences.

The digital experience should feel like entering a modern embassy designed by a world-class architect.

Every transition should communicate importance.

Every interaction should feel intentional.

No visual noise.

No trendy gimmicks.

Only timeless sophistication.

---

# Brand Positioning

Architecture First.

Coffee Second.

Culture Everywhere.

THE EMBASSY™ exists at the intersection of:

- Specialty Coffee
- Architecture
- Design
- Literature
- Diplomacy
- Hospitality

Target Audience:

- Architects
- Designers
- Founders
- Creatives
- Luxury Travelers
- Art Collectors
- Culture Enthusiasts

---

# Brand Personality

Refined

Quiet

Intelligent

Cultured

Architectural

Editorial

Timeless

Confident

International

Minimal

---

# Brand Story

Established within a restored diplomatic building, THE EMBASSY™ was created as a meeting place for ideas.

Writers gather here.

Architects sketch here.

Founders negotiate here.

Artists exhibit here.

Coffee becomes the catalyst for conversation.

Every object inside the space has a reason to exist.

Every material carries history.

The institution functions as a modern cultural salon.

---

# Design Philosophy

Luxury through restraint.

Nothing should feel excessive.

Every element must earn its place.

The interface should resemble:

- Architectural journals
- Museum websites
- Luxury hospitality experiences
- Editorial publications

The website should feel expensive because of precision.

Not decoration.

---

# Visual Identity

Keywords:

Travertine

Walnut

Bronze

Linen

Paper

Daylight

Stone

Glass

Architecture

Editorial

---

# Color System

Primary Background:
#F6F2EA

Secondary Background:
#EFE8DD

Dark Surface:
#151515

Primary Text:
#181818

Secondary Text:
#646464

Bronze Accent:
#A67C52

Warm Shadow:
rgba(0,0,0,.08)

Border:
rgba(0,0,0,.08)

---

# Typography

## Display

Canela

Fallback:
Cormorant Garamond

---

## Body

Neue Haas Grotesk

Fallback:
Inter

---

## Mono

IBM Plex Mono

Used For:

- Dates
- Coordinates
- References
- Image Captions

---

# Grid System

Desktop

12 Columns

Max Width:
1600px

Gutter:
32px

---

Tablet

8 Columns

---

Mobile

4 Columns

---

# Image Strategy

18 Images

01 Exterior Architecture

02 Entrance Detail

03 Main Hall

04 Coffee Bar

05 Brewing Detail

06 Pastry Display

07 Reading Room

08 Cultural Event

09 Library

10 Seating Area

11 Architecture Detail

12 Natural Light

13 Signature Beverage

14 Exhibition Installation

15 Ceramic Collection

16 Community Gathering

17 Terrace

18 Closing Lifestyle Shot

---

# Homepage Structure

Hero

Manifesto

Architecture

Coffee Program

Reading Room

Cultural Calendar

Signature Spaces

Gallery

Journal

Reservations

Footer

---

# Hero Section

Height:
100vh

Video Background

Slow Motion Architecture Film

Camera Movement:
Extremely Slow

Headline:

A House For Coffee, Culture, And Conversation.

Subheadline:

An International Café For Architecture, Literature, And Contemporary Culture.

CTA:

Enter The Embassy

---

# Hero Animation

Loader Fade

Video Reveal

Headline Character Animation

GSAP SplitType

Duration:
2.2s

Ease:
power4.out

---

# Manifesto Section

Large Editorial Layout

Headline:

Designed For The Exchange Of Ideas.

Copy discusses:

Architecture

Conversation

Coffee

Culture

Diplomacy

Large negative space.

---

# Architecture Section

Fullscreen imagery.

Text blocks reveal individually.

Floor plan graphics animate.

Line drawings appear on scroll.

---

# Coffee Program

Three-column layout.

Filter Coffee

Espresso

Seasonal Program

Each card contains:

Image

Description

Origin

Tasting Notes

Brewing Method

---

# Reading Room

Horizontal Scroll Experience

Featured Books

Design Publications

Architecture Journals

Independent Magazines

Books animate forward during scroll.

---

# Cultural Calendar

Events displayed chronologically.

Includes:

Lectures

Book Launches

Exhibitions

Design Talks

Workshops

Animated timeline powered by GSAP.

---

# Signature Spaces

Four immersive sections.

The Hall

The Library

The Terrace

The Gallery

Each space receives:

Large image

Architectural description

Ambient animation

---

# Gallery

Masonry Layout

9 Images

Parallax Motion

Hover Effects:

Scale 1.05

Opacity overlay

Caption reveal

---

# Journal

Editorial Cards

Topics:

Architecture

Coffee

Design

Culture

Travel

Cards animate upward on scroll.

---

# Reservation Experience

Fullscreen section.

Minimal form.

Elegant spacing.

Bronze accents.

Large typography.

---

# Footer

Institutional style.

Address

Opening Hours

Social Links

Newsletter

Legal

---

# Motion System

Primary Stack:

Lenis

GSAP

ScrollTrigger

SplitType

---

# Scroll Behavior

Smooth

Heavy

Architectural

Never rushed

Sections overlap slightly.

---

# Animation Language

Fade

Mask

Scale

Clip Path

Parallax

Typography Reveal

No bouncing.

No elastic effects.

No flashy motion.

---

# Cursor

Custom Bronze Cursor

Default:
Circle

Hover:
Expand

Displays:

VIEW

READ

ENTER

RESERVE

---

# Loader

Background:
Travertine

Animated Logo Mark

Architectural line drawing appears.

Duration:
2.5s

---

# Microinteractions

Buttons

Subtle elevation

Arrow movement

Text shift

---

Links

Underline growth

Opacity transition

---

Images

Scale

Light movement

Caption fade

---

# Sound Design (Optional)

Ambient room tone

Page entry only

Muted by default

---

# Responsive Strategy

Desktop:
Full experience

Tablet:
Reduced parallax

Mobile:
No heavy transforms

Performance first

---

# Accessibility

AA Compliant

Keyboard Navigation

Focus States

Contrast Tested

Reduced Motion Support

ARIA Labels

---

# Performance Targets

Lighthouse

Performance:
95+

Accessibility:
100

Best Practices:
100

SEO:
100

---

# Technical Stack

Vite

TypeScript

SCSS

GSAP

Lenis

SplitType

Embla Carousel

Vercel

---

# Folder Structure

src

components

sections

animations

assets

styles

utils

hooks

pages

public

---

# Awards Target

Awwwards SOTD

CSSDA

FWA

Codrops Feature

GSAP Showcase

---
# Motion Direction

Motion is treated as a storytelling medium rather than decoration.

Every animation must communicate hierarchy, materiality, and atmosphere.

The interface should feel cinematic, restrained, and physically believable.

Never animate simply because an element enters the viewport.

Motion should always reinforce the narrative.

---

## Motion Stack

GSAP 3

ScrollTrigger

Lenis

SplitType

Custom Cursor

CSS Variables

Intersection Observer (where appropriate)

requestAnimationFrame

---

## Motion Principles

• Slow over fast
• Large movements over small movements
• Layered reveals
• Staggered timing
• Continuous flow
• Physical easing
• No abrupt stops
• No excessive bouncing

---

## Global Timing

Small UI
0.25s

Cards
0.6s

Images
0.9s

Section reveals
1.2s

Hero
2.4s

Page transitions
1.5–2.0s

---

## GSAP Ease

power3.out

power4.out

expo.out

sine.inOut

Never use:
bounce
elastic
rough

---

# Loader

Black (or brand background)

Animated SVG Logo

Logo Draw

↓

Logo Fill

↓

Noise Overlay

↓

Headline Fade

↓

Hero Reveal

↓

Scroll Unlock

Duration

2.5–3 seconds

---

# Hero Animation

Background image
Scale 1.15 → 1

Opacity
0 → 1

Headline

SplitType

Characters stagger

0.04 delay

Paragraph

40px translateY

Opacity

CTA

Fade

Scale

Arrow appears last

---

# Scroll Experience

Lenis Smooth Scroll

Duration

1.2

Touch Multiplier

1.5

Desktop inertia enabled

Mobile reduced motion

---

# Section Reveal Pattern

Before

Opacity 0

translateY 120px

Scale .96

Blur 8px

After

Opacity 1

translateY 0

Scale 1

Blur 0

Duration

1 second

---

# Image Animation

Every image

Clip-path reveal

↓

Scale

↓

Parallax

↓

Hover zoom

↓

Caption reveal

Hover

scale(1.05)

---

# Text Animation

Headlines

SplitType

Characters stagger

Paragraphs

Fade Up

Quotes

Mask Reveal

Numbers

Counter Animation

---

# Horizontal Gallery

Pinned Section

Images move horizontally

Foreground moves faster

Background slower

Depth created with layered speed

---

# Cursor

Default

12px circle

Hover

64px

Displays

VIEW

ENTER

READ

BOOK

DISCOVER

Magnetic buttons

0.25 second interpolation

---

# Navigation

Navbar

Transparent

↓

Solid after 120px

Logo shrinks

Links fade

Indicator line grows

---

# Cards

Reveal

translateY

Opacity

Hover

Lift 12px

Shadow

Image scale

Text slide

---

# Buttons

Border animation

Background fill

Arrow slides

Cursor expands

---

# Gallery

Images

Clip reveal

Hover zoom

Mouse parallax

Metadata fades upward

---

# Page Transition (Barba.js Projects)

Current page

Opacity 1

↓

Mask closes

↓

Next page preloads

↓

Mask opens

↓

Hero animates

Duration

1.8 seconds

---

# ScrollTrigger

Pin Hero

Pin Gallery

Pin Timeline

Pin Quote

Pin Architecture

Pin Manifesto

Scrub animations

No sudden snapping

---

# Ambient Motion

Floating light

Noise overlay

Subtle grain

Slow gradient movement

Breathing background

Moving shadows

---

# Performance Rules

Only transform

Only opacity

No layout thrashing

No expensive filters

GPU acceleration

Lazy loading

AVIF images

120fps target

---

# Reduced Motion

Respect prefers-reduced-motion

Disable

SplitType

Heavy parallax

Pinned sections

Large timelines

Replace with simple fades

---

# Final Motion Goal

The user should never notice individual animations.

They should feel as though the entire website is a single continuous cinematic sequence, where every movement is deliberate, physically grounded, and inseparable from the storytelling.
# Final Experience Goal

The visitor should feel they spent ten minutes inside a world-renowned cultural institution rather than browsing a café website.