<div align="center">

# ROYAL MAISON
### Haute Parfumerie & Artisanal Ouds — Luxury E-Commerce Storefront

[![Next.js](https://img.shields.io/badge/Next.js-16.4-0A0A0A?style=for-the-badge&logo=next.js&logoColor=D4B483)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-0A0A0A?style=for-the-badge&logo=typescript&logoColor=D4B483)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-0A0A0A?style=for-the-badge&logo=tailwindcss&logoColor=D4B483)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-Animated-0A0A0A?style=for-the-badge&logo=framer&logoColor=D4B483)](https://www.framer.com/motion/)

*An editorial, high-contrast luxury fragrance storefront engineered with Next.js App Router, TypeScript, Tailwind CSS, and Framer Motion.*

![Royal Maison Hero Preview](./public/images/hero/hero-oud.webp)

</div>

---

## Brand & Visual Direction

**Royal Maison** is built around an understated haute-parfumerie aesthetic — pairing obsidian dark sections (`#0A0A0A`) with warm parchment surfaces (`#FAF8F5`) and burnished gold accents (`#D4B483` / `#B89768`). Every page follows a deliberate alternating dark-and-cream editorial rhythm, cinematic ambient video headers, and modular section architecture.

## Key Features

- **Editorial Multi-Page Architecture:** Full App Router storefront covering the flagship landing experience, seasonal drops, atelier distillation process, heritage story, and private concierge desk.
- **Dynamic Collection Routing (`/collections/[slug]`):** Single dynamic route powering individual extrait & reserve profiles (`royal-oud`, `oriental-amber`, `pure-attars`, `private-reserve`, `gift-sets`) with related reserve recommendations and automatic `404` fallback.
- **Interactive Navigation & Discovery:** Desktop mega-menu dropdown with featured reserve preview, responsive slide-over mobile drawer with category accordion, and quick-search modal with popular fragrance tags.
- **Category Filtering & Scent Architecture:** Interactive category filtering on `/new-arrivals` (`All`, `Extrait de Parfum`, `Private Reserve`, `Pure Attar`), top/heart/base olfactory pyramid breakdown, and ambient atelier craft films.
- **Custom Luxury 404 Experience:** Branded `not-found.tsx` boundary guiding visitors seamlessly back to the main atelier, new arrivals, or concierge desk.

## Application Routes

| Route | Type | Description |
| :--- | :--- | :--- |
| `/` | Static | Full-bleed hero slider, Olfactory Reserve grid, New Arrivals showcase, Atelier highlights, and Craft films |
| `/new-arrivals` | Static | Latest small-batch releases with live category filter tabs, raw note breakdown, and collector highlights |
| `/our-craft` | Static | 4-stage distillation & oak maceration process, 30% extrait anatomy, three-layer sillage pyramid, and atelier guarantee |
| `/about` | Static | Maison heritage, lineage timeline, craft metrics, and formulation standards |
| `/contact` | Static | Private atelier consultation booking form and direct concierge desk details |
| `/collections/[slug]` | Dynamic | Individual fragrance profile page with olfactory notes, concentration details, and related extraits |
| `/_not-found` | Static | Custom Royal Maison 404 error boundary |

## Project Structure

```text
├── app/
│   ├── about/                  # Heritage page & modular sections
│   ├── collections/[slug]/     # Dynamic fragrance detail route
│   ├── components/             # Global Navbar (mega-menu, search, mobile drawer) & Footer
│   ├── contact/                # Private consultation & concierge page
│   ├── data-objects/           # Centralized fragrance, hero, craft & arrival datasets
│   ├── new-arrivals/           # Seasonal drops & interactive filter sections
│   ├── our-craft/              # Distillation process, anatomy & sillage pyramid
│   ├── sections/               # Flagship Home page sections
│   ├── types/                  # TypeScript interfaces
│   ├── layout.tsx              # Root layout, typography & metadata
│   └── not-found.tsx           # Custom 404 page
└── public/
    ├── images/                 # Hero, about, main brand logo & product photography
    └── videos/                 # Ambient atelier & distillation background films

Tech Stack

Framework: Next.js 16 (App Router & Turbopack)

Language: TypeScript & JavaScript (ES6+)

Styling: Tailwind CSS

Motion & Icons: Framer Motion, Lucide React

Media Optimization: next/image with responsive sizes & HTML5 ambient video loops