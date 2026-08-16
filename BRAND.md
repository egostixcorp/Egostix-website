# Egostix Brand & UI System Guidelines

This document defines the branding guidelines, visual styling rules, typography systems, color combinations, and asset mapping for **Egostix Engineering** and its products.

---

## 1. Typography System

We use two primary fonts to create contrast between technical/bold headings and clean, highly readable body copy.

| Font Role | Font Name | Tailwind Font Class | CSS Variable | Asset Path |
| :--- | :--- | :--- | :--- | :--- |
| **Headings & Logos** | Barracuda (Regular/Bold) | `font-ego` | `--font-barracuda` | [`src/app/font/Barracuda-regular.ttf`](file:///d:/Documents/00_Company/Company/egostix-landing-page/src/app/font/Barracuda-regular.ttf), [`public/BarracudaBold.ttf`](file:///d:/Documents/00_Company/Company/egostix-landing-page/public/BarracudaBold.ttf) |
| **Body & UI Text** | Inter | `font-inter` | `--font-inter` | Loaded from Google Fonts in [`layout.tsx`](file:///d:/Documents/00_Company/Company/egostix-landing-page/src/app/layout.tsx) |
| **Alternative Body** | Outfit | - | - | Loaded as fallback in layout, file: [`src/app/font/Outfit-Variable.ttf`](file:///d:/Documents/00_Company/Company/egostix-landing-page/src/app/font/Outfit-Variable.ttf) |

### Heading Styling Rules
*   Use `font-ego` for prominent titles, headings, and branding elements.
*   Combine `font-ego` with standard Tailwind weights (e.g. `font-extrabold` or `font-bold`).
*   Example:
    ```tsx
    <h1 className="font-ego text-3xl font-extrabold text-EgostixBlue tablet:text-5xl">
      Egostix Engineering
    </h1>
    ```

---

## 2. Color Combinations & Layout Schemes

The visual design is anchored on a neon-electric blue paired with dark surfaces (for the core brand) and vibrant product-specific accents.

### Core Corporate Theme: Egostix Blue & Slate
Used for main landing pages, corporate headers, footers, and general Egostix branding.

*   **Official Brand Tagline:** "The Technology Network for Human Life"
*   **Primary Accent Color:** Electric Blue: `#001bff` (Tailwind color: `text-EgostixBlue` / `bg-EgostixBlue`)
*   **Light Mode Scheme:**
    *   Background: Pure White (`#ffffff`) or light slate
    *   Text: Charcoal / Dark Gray (`text-gray-700` or `#1a1a1a`)
    *   Borders / Accents: Blue borders (`border-blue-600` or `border-EgostixBlue/20`)
*   **Dark Mode Scheme:**
    *   Background: Deep Black (`dark:bg-black` / `#000000`)
    *   Text: Pure White (`text-white`) or light silver (`text-gray-300`)
    *   Borders / Accents: Glowing neon blue strokes, glassmorphic dark sheets

### Product Theme 1: Exelth (Connected Health)
Exelth represents medical/healthcare intelligence. Its brand identity uses a clean, tech-organic green palette.

*   **Key Colors:**
    *   Exelth Green: `#16a34a` (Tailwind `bg-green-600` / `text-green-600`)
    *   Contrast: Pure White (`#ffffff`), Light Gray
*   **Layout Style:**
    *   Highly clean layouts with green bounding blocks.
    *   Tagline styling: Large italicized serif or sans-serif quote layout.
    *   Example section style:
        ```tsx
        <div className="bg-green-600 text-white p-8">...</div>
        ```

### Product Theme 2: Egostix Media (Creative Intelligence)
Egostix Media is focused on imagination and content intelligence. It uses deep dark aesthetics and futuristic overlays.

*   **Key Colors:**
    *   Deep Space Gray / Black
    *   Translucent blue / purple gradients (`gradient-radial`, `gradient-conic`)
*   **Layout Style:**
    *   Transparent asset cards with subtle outline borders.
    *   Clean image placements with scale-up hover animations (`group-hover:scale-105`).

---

## 3. UI Guidelines & Layout Framework

### Media Breakpoints
Always design responsively utilizing the customized tailwind screen steps:
*   `tablet:` `@media (min-width: 640px)` (Standard spacing: `tablet:px-[15%]`)
*   `laptop:` `@media (min-width: 1024px)`
*   `desktop:` `@media (min-width: 1280px)`

### Core Layout Constraints
*   **Header Height:** Fixed height of `h-16` (64px) with fixed top position. Use blur/glassmorphism overlays (`backdrop-blur-sm bg-white/10`).
*   **Page Container Padding:** Use `tablet:px-[15%] px-2` to create clean, centered content gutters.
*   **Borders & Highlights:** Use thin, clean borders (`border` or `border-blue-600`) to frame products instead of heavy solid backgrounds.

### Micro-Animations
*   **Hover Scaling:** Add smooth transitions on interactive cards: `transition-transform duration-300 group-hover:scale-105`.
*   **Entry Animations:** Utilize keyframe utilities like `animate-slideIn` and `animate-background-shine` for ambient header or hero sections.

---

## 4. Asset Directory

Below is the catalog of approved brand assets and team profile media.

### Brand Logos & Assets
*   **Logo File:** [`public/brand/egostix.png`](file:///d:/Documents/00_Company/Company/egostix-landing-page/public/brand/egostix.png)
    *   *Usage:* Official company logo representation. Keep aspect ratio intact.

### Product Media
*   **Exelth Core Logo/Mockup:** [`public/product/exelth.png`](file:///d:/Documents/00_Company/Company/egostix-landing-page/public/product/exelth.png)
*   **Exelth Banner Green/White:** [`public/product/exelth-green-white.png`](file:///d:/Documents/00_Company/Company/egostix-landing-page/public/product/exelth-green-white.png)
*   **Egostix Media Transparent asset:** [`public/product/egostix-media-trans.png`](file:///d:/Documents/00_Company/Company/egostix-landing-page/public/product/egostix-media-trans.png)

### Team Pictures
*   **CEO Photo (Arun Roy):** [`public/team/arun.png`](file:///d:/Documents/00_Company/Company/egostix-landing-page/public/team/arun.png)
*   **CTO Photo (Titas Ghosh):** [`public/team/titas.png`](file:///d:/Documents/00_Company/Company/egostix-landing-page/public/team/titas.png)
