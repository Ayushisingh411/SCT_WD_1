# 🌌 Nexus Studio | Premium Glassmorphic & Neumorphic Landing Page

A next-generation, high-performance responsive landing page built entirely with **Vanilla HTML5, CSS3 Variables, and ES6+ JavaScript**. It features a modern dark obsidian aesthetic, blending translucent glassmorphism overlays with soft neumorphic elements, and a dynamic scroll-activated ambient color-cycling system.

Designed as a modern startup portfolio piece, this project avoids common templates to showcase custom frontend animations, responsive grids, and solid accessibility foundations.

---

## ✨ Core Features

- **🌐 Sticky Nav & Active Page Tracking**: A sticky glassmorphic navigation bar that solidifies and lights up a glowing cyan bottom border on scroll, featuring an Intersection Observer to automatically highlight active sections.
- **🎨 Dynamic Scroll-Based Color Shift**: The accent color theme (neon cyan to electric purple gradients) and background drifting blobs dynamically cycle through the color wheel as the user scrolls, creating a responsive ambient color shift.
- **⚡ Interactive Parallax Widgets**: Mouse coordinates relative to the Hero container tilt the dashboard mockup in 3D, creating a rich visual parallax depth.
- **🔮 Coordinate-Following Border Glows**: Premium Features cards track cursor movement, rendering a radial hover glow directly over 1px transparent borders.
- **🎯 3D Tilt Services**: Services widgets rotate in 3D relative to cursor angles and expand on hover to smoothly slide up additional information.
- **🚀 Viewport-Triggered Counter Statistics**: A time-based count-up animation that increments numbers smoothly using an `ease-out quad` algorithm as soon as they enter the screen viewport.
- **💬 Testimonial Autoplay Slider**: A slide carousel featuring manual dot controllers, dot reset sequences, and cursor detection to pause autoplay when reading reviews.
- **🔑 Accessible Accordions**: FAQ items toggle height smoothly using measured `scrollHeight` in pixels, maintaining compliant screen-reader ARIA states (`aria-expanded`, `aria-hidden`).
- **📧 Validated Forms with Toasts**: Contact and Newsletter forms validate entries inline and display success notifications via a sliding glassmorphic Toast system.

---

## 🛠️ Technology Stack

- **Markup**: HTML5 (Semantic elements: `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`)
- **Styling**: CSS3 (Custom design tokens, Flexbox/Grid systems, cubic-bezier ease curves, GPU compositor-bound animations)
- **Logic**: Vanilla ES6+ JavaScript (Intersection Observer, requestAnimationFrame, time-based animations, event listeners)
- **Local Server & Build Tool**: Vite (Minification, module transformations, cache-busting hashing)

---

## 🚀 Getting Started

To run the project locally, ensure you have **Node.js** installed on your system.

### 1. Clone the Workspace
```bash
git clone https://github.com/Ayushisingh411/SCT_WD_1.git
cd SCT_WD_1
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Launch Development Server
Starts the hot-reloading development server under Vite (typically maps to `http://localhost:5173`).
```bash
npm run dev
```

### 4. Build for Production
Compiles, minifies, and bundles assets into the optimized static `dist/` directory.
```bash
npm run build
```

---

## 📁 Folder Structure

```
SCT_WD_1/
├── assets/                  # Raw design resources
│   ├── images/              # Custom screenshot mockups & avatars
│   └── icons/               # SVGs and UI symbols
├── dist/                    # Compiled and minified production bundle
├── index.html               # Semantic HTML index page
├── style.css                # Global styles and design system variables
├── script.js                # Interactive modular javascript controls
├── package.json             # Dev server & scripts configurations
└── README.md                # Github overview documentation
```

---

## ♿ Accessibility & SEO Best Practices

- **Screen Reader Friendly**: Standard semantic markup structures coupled with active `aria-` labels, roles, and toggled expanded/hidden states.
- **Keyboard Navigation**: Active outline styles (`:focus-visible`) set up on navigation triggers, links, buttons, and accordions.
- **High Contrast**: Obsidian backgrounds paired with ultra-white text to maintain comfortable reading contrast ratios.
- **Optimization**: JS loops decoupled from scrolling threads, requestAnimationFrame recursion hooks, and CSS composing variables to maintain a steady 60FPS.
