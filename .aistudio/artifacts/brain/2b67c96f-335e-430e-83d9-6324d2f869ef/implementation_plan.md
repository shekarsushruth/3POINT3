# Client & Partner Brand Logos Marquee

Upgrade the post-showcase client ribbon from plain uppercase text labels to high-fidelity, monochrome vector brand logos for Gujarat Titans, Fratelli Wines, Meta, Modern, WhatsApp, and the Government of Karnataka, preserving the seamless looping marquee and dark aesthetic.

### User Review & Critical Decisions

> [!IMPORTANT]
> The visual presentation and roster of partners have been confirmed via Phase 1 clarification:
> - **Visual Direction**: Crisp monochrome white (`text-white` / `fill-white`) vector marks with `opacity-60` resting state and `opacity-100` hover focus on a pure black ribbon.
> - **Brand Selection**: Strictly the 5 existing brands (Gujarat Titans, Fratelli Wines, Meta, Modern, WhatsApp) plus the Government of Karnataka.

- **Confirmed Decision 1**: All 6 logos rendered with authentic vector marks and typographic lockups in unified monochrome white, eliminating raster distortion and pixelation.
- **Confirmed Decision 2**: Balanced bounding box dimensions (`h-7 md:h-8` with proportional aspect widths) ensuring optical parity between crests, wordmarks, and seals.

---

### 1. Overview & Core Concept

- **What It Does**: Replaces the generic uppercase text list in the infinite scrolling marquee below the Work Showcase with authentic, recognizable brand logos for high-profile clients and institutional partners.
- **Target Audience / Persona**: Brands, agencies, artists, and institutional event producers reviewing 3point3 Studios' track record with premier sports franchises, global tech enterprises, leading FMCG brands, and government departments.
- **Key Value**: Instantly elevates credibility, visual authority, and production prestige through crisp, recognizable corporate and government identity marks.

---

### 2. User Experience & Visual Design

- **Key User Flows**:
  1. User scrolls past the Work Showcase section into the partner strip.
  2. The marquee smoothly glides left-to-right infinitely across the screen with gentle gradient masks on the viewport edges.
  3. Hovering over any brand logo smoothly illuminates it from subtle muted white (`opacity-60`) to full radiance (`opacity-100`) in 300ms.
  4. Vector graphics remain razor-sharp across retina displays and responsive mobile viewports.

- **Visual Identity & Theme**:
  - *Aesthetic Direction*: Dark luxury / cinematic studio minimalism.
  - *Color Palette*: Pitch black `#000000` canvas, subtle `border-t border-white/10`, pure white `#FFFFFF` vector paths with translucent resting states (`text-white/60`).
  - *Typography & Lockups*:
    - **Gujarat Titans**: Iconic sharp geometric triangular 'GT' shield emblem accompanied by bold athletic typography.
    - **Fratelli Wines**: Sophisticated European serif wordmark with vineyard crest.
    - **Meta**: Official Meta infinity geometric loop glyph with sleek clean wordmark.
    - **Modern**: Iconic geometric lowercase slab-sans Modern Foods wordmark.
    - **WhatsApp**: Official speech-bubble phone mark with signature wordmark.
    - **Government of Karnataka**: Official Gandaberunda (mythical two-headed eagle) state emblem with bilingual or official bilingual state title lockup.

- **Interactive Feedback & Motion**:
  - Continuous linear Framer Motion marquee (`x: ["0%", "-50%"]`) running at 35s per cycle for steady, legible pacing.
  - Smooth opacity transitions (`transition-opacity duration-300 ease-out`).

---

### 3. Key Product Decisions & Trade-Offs

- **Decision 1: Native Inline SVG Components vs External Raster Images**
  - *Chosen Approach*: Implement dedicated vector SVG glyphs directly in `ClientLogos.tsx` (using existing official Meta and WhatsApp vector paths from `/public` and crafting authentic vector marks for GT, Fratelli, Modern, and Karnataka).
  - *Why*: Eliminates network latency, broken image boxes, fuzzy PNG artifacts on dark backgrounds, and white background bounding boxes. Enables uniform `currentColor` styling.
  - *Alternatives Considered*: Hosting raster PNGs (rejected: creates pixelation, requires external downloads, and often suffers from ugly dark-mode fringing).

- **Decision 2: Optical Bounding Box Standardization**
  - *Chosen Approach*: Constrain every logo within a standardized height container (`h-6 md:h-8`) with tailored horizontal padding (`space-x-12 md:space-x-20`).
  - *Why*: Prevents circular seals (Karnataka) or wide wordmarks (Gujarat Titans, WhatsApp) from dominating adjacent logos.

---

### 4. Technical Architecture & Data Strategy *(Technical Reference)*

```
┌─────────────────────────────────────────────────────────────┐
│                       Work Showcase                         │
└──────────────────────────────┬──────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────┐
│              ClientLogos (Banner Container)                 │
│  - Edge gradient masks: from-black via-transparent to-black │
│  - Border top: border-white/10                              │
│                                                             │
│   ┌─────────────────────────────────────────────────────┐   │
│   │             Framer Motion Marquee Loop              │   │
│   │         (x: 0% -> -50%, linear infinite)            │   │
│   │                                                     │   │
│   │  [Gujarat Titans]  [Fratelli]  [Meta]               │   │
│   │  [Modern]  [WhatsApp]  [Govt of Karnataka]  ...     │   │
│   └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

- **Interactive Component Mapping**:
  - `ClientLogos.tsx`: Maintains the repeated client sequence rendered with `<motion.div>`.
  - Sub-components / SVG renderers:
    - `<GujaratTitansLogo />`: Geometric shield crest + bold GT wordmark.
    - `<FratelliLogo />`: Elegant serif lettering + vineyard insignia.
    - `<MetaLogo />`: Official infinity loop + Meta typography.
    - `<ModernLogo />`: Bold geometric Modern Foods brand mark.
    - `<WhatsAppLogo />`: Chat bubble glyph + WhatsApp typography.
    - `<KarnatakaGovtLogo />`: Official Gandaberunda emblem + Government of Karnataka title.
