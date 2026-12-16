# HAVEN — Multi-Layer 3D Parallax Concept

> **Concept Project Notice:** *HAVEN* is a fictional mountain sanctuary concept created purely as an interactive front-end animation & 3D parallax demo—not a real-world resort or client website.

An experimental, multi-layer 3D parallax web showcase built around a fictional alpine retreat (*HAVEN*) using layered scene assets. Powered by **React 19**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, **Lenis** smooth scrolling, and a custom **HTML5 Canvas** atmospheric mist and particle engine.

![HAVEN 3D Parallax Hero](docs/screenshots/hero-start.png)

---

## Features

- **5-Layer Scroll & Pointer 3D Parallax Hero (`420vh` Runway)**
  - **Layer 0 (`peaks.png`)**: Snow-capped Himalayan peaks & valley.
  - **Layer 1 (`ridge-mist.png` + Canvas)**: Scroll-revealed afternoon valley mist paired with drifting procedural mist puffs and golden alpine motes.
  - **Layer 2 (Editorial Typography)**: `HAVEN` serif wordmark positioned *between* the peaks and the foreground architecture so it glides behind the villas and canopy on scroll.
  - **Layer 3 (`resort-cutout.png`)**: Transparent PNG cutout of the five terraced timber-and-stone villas and heated infinity pool.
  - **Layer 4 (`foreground-trees.png`)**: Transparent PNG cutout of the foreground cedar/pine canopy and mossy boulders that parts outward as you descend.
- **Unobtrusive Minimal Corner Navigation**: Compact floating `HAVEN` mark (top-left) and `Reserve` + `Menu` pills (top-right) with a fullscreen glassmorphic navigation drawer, leaving the mountain sky unobstructed.
- **Interactive 3D Spatial Layer Stack**: Toggle between a tilted **3D Exploded Stack** of all four scene planes and a **Composite View**.
- **Architectural Hotspot Inspector**: Clickable blueprint pins and cards that smoothly zoom and pan to the *Living Sedum Roofs*, *Geothermal Infinity Pool*, and *Dry-Stacked Stone Plinth*.
- **Atmospheric Shift & Panorama Finale**: Scroll-scrubbed transition from crisp morning peaks to drifting valley mist, followed by a full-bleed master panorama (`master.png`) and a demo inquiry modal.

---

## Screenshots

### Hero — Mid-Scroll Canopy Parting & Sanctuary Approach
![Hero Mid-Scroll Parallax](docs/screenshots/hero-mid.png)

### 3D Exploded Spatial Composition
![3D Exploded Layer Stack](docs/screenshots/layers-3d.png)

### Architectural Hotspot Inspector
![Architectural Hotspots](docs/screenshots/architecture.png)

### Atmospheric Shift — The Ridge & Mist
![Ridge and Mist Transition](docs/screenshots/ridge-mist.png)

---

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Motion & Parallax**: Framer Motion (`useScroll`, `useTransform`, `useSpring`, `useMotionValue`, `AnimatePresence`)
- **Smooth Scrolling**: Lenis
- **Icons**: Lucide React
- **Atmosphere**: Custom HTML5 Canvas particle & mist engine

---

## Project Structure

```text
e:\Parallax
├── docs/
│   └── screenshots/          # GitHub README screenshots
├── images/                   # Clean, watermark-free source PNG layers
├── public/
│   └── images/               # Served static parallax layers
│       ├── peaks.png
│       ├── ridge-mist.png
│       ├── resort-cutout.png
│       ├── foreground-trees.png
│       └── master.png
└── src/
    ├── components/
    │   ├── Preloader.tsx
    │   ├── Navbar.tsx
    │   ├── ParallaxHero.tsx
    │   ├── LayerStackSection.tsx
    │   ├── ArchitectureSection.tsx
    │   ├── RidgeMistSection.tsx
    │   ├── PanoramaSection.tsx
    │   └── ReserveModal.tsx
    ├── App.tsx
    ├── main.tsx
    └── index.css
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type-check and build for production
npm run build
```

