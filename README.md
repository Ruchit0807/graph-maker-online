# 📈 Graph Maker Online

<div align="center">

[![Astro](https://img.shields.io/badge/Astro-5.0+-FF5D01?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.0-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![Cloudflare Pages](https://img.shields.io/badge/Cloudflare_Pages-Deploy-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)](https://pages.cloudflare.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](LICENSE)
[![Zero Tracking](https://img.shields.io/badge/Privacy-100%25_Client--Side-brightgreen?style=for-the-badge&logo=shield)](https://graphmakeronline.com/privacy-policy/)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=for-the-badge)](CONTRIBUTING.md)

### *The Free, Privacy-First Scientific Graphing Suite & Printable Lab Paper Generator*

[🌐 **Live Website**](https://graphmakeronline.com) • [📐 **Interactive Plotter**](https://graphmakeronline.com/plotter/) • [🖨️ **Print Blank Graph Paper**](https://graphmakeronline.com/print-graph-paper/) • [📊 **Chart Makers**](https://graphmakeronline.com/#tools) • [📖 **Math Guides**](https://graphmakeronline.com/learn/)

<br />

<p align="center">
  <img src="./public/og-image.png" alt="Graph Maker Online Preview Banner" width="90%" style="border-radius: 12px; box-shadow: 0 20px 40px rgba(0,0,0,0.15);" />
</p>

</div>

---

## 🌟 Overview

**Graph Maker Online** is an open-source, client-side web application engineered for students, educators, researchers, engineers, and scientists. It replaces clunky software and paid paywalled graphing tools with an ultra-fast, high-precision graphing experience directly in the browser.

Whether you need to plot experimental coordinates on **laboratory green millimeter paper**, perform **linear regression ($y = mx + c$)**, shade the **area under a curve (numerical integration)**, generate **high-resolution printable PDF graph paper**, or build presentation-ready **statistical charts** (Bar, Line, Pie, Scatter, Histogram, Area), Graph Maker Online handles it with zero latency and 100% client-side privacy.

---

## ✨ Key Highlights

- 🔒 **100% Client-Side Privacy**: No telemetry, no databases, no tracking. Coordinate arrays, uploaded CSVs, and mathematical models never leave your browser engine.
- 📐 **Authentic Laboratory Millimeter Paper**: True 1 cm major grid squares with 1 mm minor divisions ($10 \times 10$ subdivisions) calibrated for authentic physical lab reports.
- 🧮 **Built-in Computer Algebra & Math Parser**: Recursive-descent parser supporting polynomials, trigonometric, hyperbolic, logarithmic, exponential, and fractional power functions.
- 📊 **Instant Linear Regression & Statistics**: Real-time least-squares best fit ($y = mx + c$, slope, intercept, and correlation coefficient $R^2$) plus automated min, max, mean, and count.
- 📈 **Calculus & Area Under Curve**: Trapezoidal numerical integration engine with visual boundary controls $[a, b]$ and shaded definite integral highlights.
- 🖨️ **High-DPI Export & Paper Generator**: Export lossless vector SVGs, publication-grade 300+ DPI PNGs, or print custom grid paper (Standard, Millimeter, Engineering Log/Semi-Log, Isometric, Polar) in A4/Letter formats.
- ⚡ **Zero-Latency Performance**: Built with Astro static generation and Tailwind CSS v4 for near-instant page loads and 100/100 Lighthouse performance.

---

## 🛠️ The Complete Suite of Tools

| Tool | Route | Description |
| :--- | :--- | :--- |
| **Interactive Coordinate Plotter** | [`/plotter/`](https://graphmakeronline.com/plotter/) | Full-featured lab plotter with canvas drawing, point plotting, CSV import, mathematical equations, and integration. |
| **Printable Graph Paper PDF** | [`/print-graph-paper/`](https://graphmakeronline.com/print-graph-paper/) | Generate customizable blank graph paper with millimeter grids, customizable margins, color accents, and print layouts. |
| **Engineering Graph Paper** | [`/engineering-graph-paper/`](https://graphmakeronline.com/engineering-graph-paper/) | Logarithmic and semi-logarithmic grid paper designed for electrical, mechanical, and acoustics engineering. |
| **Line Graph Maker** | [`/line-graph-maker/`](https://graphmakeronline.com/line-graph-maker/) | Time-series, multi-series trend analysis, and continuous data visualization with markers and smooth interpolation. |
| **Bar Chart Maker** | [`/bar-chart-maker/`](https://graphmakeronline.com/bar-chart-maker/) | High-contrast categorical comparisons with vertical column and horizontal bar orientations. |
| **Pie & Donut Chart Maker** | [`/pie-chart-maker/`](https://graphmakeronline.com/pie-chart-maker/) | Proportional data visualization with slice exploding, custom color palettes, and percentage labels. |
| **Scatter Plot & Correlation** | [`/scatter-plot-maker/`](https://graphmakeronline.com/scatter-plot-maker/) | Bivariate point clouds with trendline detection, point labeling, and cluster discovery. |
| **Histogram Maker** | [`/histogram-maker/`](https://graphmakeronline.com/histogram-maker/) | Frequency distributions, continuous data binning, and probability density approximations. |
| **Area Chart Maker** | [`/area-chart-maker/`](https://graphmakeronline.com/area-chart-maker/) | Cumulative data trends, stacked volume changes, and visual integral estimations. |
| **Interactive Learning Center** | [`/learn/`](https://graphmakeronline.com/learn/) | Illustrated educational guides on Cartesian planes, slope formulas, regression, and graph selection. |

---

## 🚀 Quick Start & Local Development

### Prerequisites

- **Node.js**: `v22.12.0` or higher recommended
- **npm** / **pnpm** / **yarn**

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Ruchit0807/graph-maker-online.git
   cd graph-maker-online
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the local development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:4321](http://localhost:4321) in your browser to view the application with hot-reloading.

4. **Build for production:**
   ```bash
   npm run build
   ```
   Static output is compiled to the `./dist/` directory, ready for edge CDN hosting.

5. **Preview the production build locally:**
   ```bash
   npm run preview
   ```

---

## ⌨️ Power-User Keyboard Shortcuts

Speed up lab work and graphing with built-in canvas shortcuts:

| Key | Action | Description |
| :---: | :--- | :--- |
| <kbd>P</kbd> | **Plot Mode** | Switch to coordinate point click-and-plot |
| <kbd>L</kbd> | **Line Tool** | Draw straight line segments between points |
| <kbd>D</kbd> | **Draw / Freehand** | Activate freehand sketch pencil |
| <kbd>E</kbd> | **Eraser** | Erase lines, points, or annotations |
| <kbd>T</kbd> | **Text Label** | Insert custom math notes or coordinate callouts |
| <kbd>R</kbd> | **Linear Regression** | Toggle best-fit regression line calculation |
| <kbd>A</kbd> | **Find Area** | Calculate definite integral under curve |
| <kbd>Ctrl</kbd> + <kbd>Z</kbd> | **Undo** | Revert the last canvas action |
| <kbd>Ctrl</kbd> + <kbd>Y</kbd> | **Redo** | Redo previously reverted action |
| <kbd>Ctrl</kbd> + <kbd>S</kbd> | **Save / Export** | Open instant image export modal (PNG/SVG) |
| <kbd>Ctrl</kbd> + <kbd>P</kbd> | **Print** | Trigger print-optimized laboratory layout |
| <kbd>?</kbd> | **Help** | Open the keyboard shortcuts cheat sheet |

---

## 🏗️ Architecture & Tech Stack

```
graph-maker-online/
├── public/                 # Static assets (favicons, manifests, robots.txt, og-image)
├── src/
│   ├── components/         # Modular Astro components
│   │   ├── charts/         # Standalone statistical chart engines (Line, Bar, Pie, etc.)
│   │   ├── ControlPanel    # Coordinate, scale, tool, and equation controls
│   │   ├── GraphCanvas     # High-precision HTML5 Canvas render engine
│   │   ├── PaperGenerator  # Vector-based printable graph paper engine
│   │   ├── ShortcutsModal  # Quick-reference keyboard shortcuts dialog
│   │   └── Header / Footer # Global navigation and accessible landmarks
│   ├── layouts/            # Master HTML layout with SEO metadata & schema markup
│   ├── pages/              # Static routing structure
│   │   ├── index.astro     # Landing page with interactive tool overview
│   │   ├── plotter/        # Main interactive laboratory plotter app
│   │   ├── print-graph-... # Printable graph paper generator
│   │   ├── learn/          # Educational mathematical knowledge base
│   │   └── *-chart-maker/  # Specialized standalone chart applications
│   └── styles/             # Global CSS and Tailwind v4 themes
├── astro.config.mjs        # Astro configuration with Tailwind & Sitemap integrations
└── wrangler.toml / pages   # Cloudflare Pages deployment configuration
```

- **Core Framework**: [Astro](https://astro.build/) (Static Site Generation for sub-millisecond TTFB)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) with custom geometric typography and fine-tuned color system
- **Rendering Engines**: Native HTML5 Canvas 2D API for high-frequency point manipulation, and Scalable Vector Graphics (SVG) for lossless exports
- **Mathematical Processing**: Zero-dependency client-side recursive-descent math tokenization & evaluation
- **Deployment**: [Cloudflare Pages](https://pages.cloudflare.com/) edge hosting via Wrangler

---

## 🚢 Deployment

Deploy to Cloudflare Pages in seconds:

```bash
# Build production bundle and deploy
npm run build
npm run deploy
```

Or connect the GitHub repository directly to Cloudflare Pages:
- **Framework preset**: Astro
- **Build command**: `npm run build`
- **Output directory**: `dist`
- **Node.js version**: `>= 22.12.0`

---

## 🤝 Contributing

Contributions make the open-source community an inspiring place to learn, create, and build. Any contributions you make are **greatly appreciated**!

1. **Fork the Project**
2. **Create your Feature Branch** (`git checkout -b feat/AmazingFeature`)
3. **Commit your Changes** (`git commit -m 'feat: add some AmazingFeature'`)
4. **Push to the Branch** (`git push origin feat/AmazingFeature`)
5. **Open a Pull Request**

---

## 📜 License

Distributed under the **MIT License**. See [`LICENSE`](LICENSE) for more information.

---

<div align="center">

Made with ❤️ for students, educators, and scientists around the world.

**[Graph Maker Online](https://graphmakeronline.com)**

</div>
