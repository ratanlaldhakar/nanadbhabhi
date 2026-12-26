# NB – Nanad Bhabhi

**Style That Defines You** — A modern, light-luxury showcase website for **NB – Nanad Bhabhi**, an ethnic, bridal, and party wear boutique in Bapu Nagar, Bhilwara, Rajasthan.

Built purely as a boutique lookbook and enquiry experience (no cart, no payment, no login): visitors browse collections and enquire directly via **WhatsApp** or **Phone**.

---

## Live Boutique Details

- **Brand:** NB – Nanad Bhabhi
- **Address:** A-1127, Near ESI Hospital, Bapu Nagar, Bhilwara, Rajasthan 311001
- **Phone & WhatsApp:** `+91 63500 61625`
- **Instagram:** [@nb_nanadbhabhi](https://www.instagram.com/nb_nanadbhabhi/) · [@nb_nanadbhabhi06](https://instagram.com/nb_nanadbhabhi06)
- **Google Maps:** [Open Location](https://maps.app.goo.gl/cD5sr96zvWz8kXib7?g_st=ac)

---

## Features & Pages

- **Home (`/`)**
  - Sticky full-screen **Hero** with featured video (`reel-dream-outfit.mp4`, kept at original uncompressed quality), mute/unmute glass button, animated scroll mouse (desktop), and seamless fade into ivory.
  - **Our Story** featuring a 3D pop-out arch portrait (`story-model.webp`), Rajasthani jaali/mandala corner filigree, and scroll parallax.
  - **Our Collections** lookbook with a scroll-flattening curved arch top edge, centre-out drawing antique gold line & diamond, category tabs, and sequential scroll-linked card reveals linking directly to product pages.
  - **Gallery** (mobile horizontal snap carousel without inner vertical scrolling, desktop masonry grid + lightbox).
  - **Reels & Highlights** with vertical video cards, glassmorphism mute/unmute controls, mobile center-snapping carousel with indicator dots, and Instagram links.
  - **Client Diaries** slider with real client looks and automatic placeholder filtering.
  - **Visit Us** split card (desktop `40% / 60%`) and stacked mobile view with clean normal Google Maps embed, `Open in Google Maps` button, address, phone, hours, and WhatsApp CTA.
  - Custom scroll-scrubbed transitions between every section (`CollectionsToGalleryTransition`, `GalleryToReelsTransition`, `ReelsToDiariesTransition`).
- **About (`/about`)** — Dedicated brand story page with photo-first mobile editorial layout, numbered pillars (`01–03`), boutique moments carousel, and desktop full-screen pop-out arch layout.
- **Collections (`/collections`)** — Dedicated magazine-style catalogue with URL-synced category filters (`?category=saree`), search, sort, editorial breaks, desktop 3-arch hero, mobile floating Back/Menu glass buttons, and custom-order WhatsApp card.
- **Product Detail (`/collections/:slug`)** — Mobile full-screen `100svh` glassmorphism story view (progress bars, tap navigation, colour swatches, swipe-up details glass sheet) and desktop two-column arched gallery with fullscreen zoom lightbox and pre-filled WhatsApp enquiry message including the product link.
- **Global Systems**
  - **Single-audio video manager (`VideoManagerContext`):** Only one video can have sound at a time (unmuting mutes others without pausing visible reels), pauses/mutes when `< 50%` visible or when tabs/modals change, `preload="none"` with near-screen lazy loading (`300px` rootMargin).
  - **Toggleable smooth scrolling (`SmoothScrollContext`):** Lenis (`lerp: 0.1`, `syncTouch: false`, single `rAF` loop, `prefers-reduced-motion` aware, `data-lenis-prevent` on overlays) with a **1-line off switch** in `src/config/smoothScroll.js`.
  - **Vercel media caching:** All images (WebP, `< 200 KB`) and videos (720p H.264 MP4 with `faststart`, except hero video kept uncompressed at `5.50 MB`) are imported via ES modules from `src/assets/` for content-hashed filenames with 1-year immutable caching in `vercel.json`.

---

## Design System

| Token | Value | Usage |
|---|---|---|
| Warm White | `#FDFBF7` | Main background |
| Soft Ivory | `#F6F0E4` | Alternate sections & footer |
| Antique Gold | `#B89B55` | Logo, borders, icons, buttons |
| Dark Gold | `#80672D` | Small gold text (readable contrast) |
| Charcoal | `#2B2723` | Body & heading text, button text on gold |
| Maroon | `#5A0F24` | Subtle italic/highlight accent |

- **Display Font:** Cormorant Garamond
- **Body Font:** Jost

---

## Tech Stack

- **React 19** + **Vite 6**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **React Router DOM v7**
- **Framer Motion v12**
- **Lenis** (smooth scrolling on desktop)
- **Lucide React** (icons)

---

## Project Structure

```text
nb/
├── index.html                  # SEO meta tags, Google Fonts, hashed favicon
├── package.json
├── vercel.json                 # Immutable /assets caching + SPA rewrites
├── vite.config.js              # Vite config (ignores raw assets watch)
├── public/
│   └── _redirects              # SPA fallback rule for static hosts
└── src/
    ├── main.jsx                # Router, MotionConfig, SmoothScroll & Video providers
    ├── App.jsx                 # Route layout, AnimatePresence page transitions
    ├── index.css               # Tailwind v4 theme tokens & glassmorphism utilities
    ├── config/
    │   └── smoothScroll.js     # 1-line toggle for Lenis smooth scrolling
    ├── context/
    │   ├── SmoothScrollContext.jsx  # Lenis instance, scroll locks & anchor offset
    │   └── VideoManagerContext.jsx  # Single-audio manager & near-screen lazy loader
    ├── data/
    │   └── boutiqueData.js     # Centralized products, links, media imports, hours & diaries
    ├── assets/                 # Content-hashed production media (imported in boutiqueData.js)
    │   ├── images/             # Optimised WebP product, story & client images
    │   ├── logo/               # Transparent gold NB monogram (WebP)
    │   ├── posters/            # WebP video poster frames
    │   └── videos/             # 720p H.264 MP4 reels (hero video kept uncompressed)
    ├── pages/
    │   ├── HomePage.jsx
    │   ├── AboutPage.jsx
    │   ├── CollectionsPage.jsx
    │   └── ProductDetailPage.jsx
    └── components/
        ├── About.jsx
        ├── ClientDiaries.jsx
        ├── Collections.jsx
        ├── CollectionsToGalleryTransition.jsx
        ├── FloatingWhatsApp.jsx
        ├── Footer.jsx
        ├── Gallery.jsx
        ├── GalleryToReelsTransition.jsx
        ├── Header.jsx
        ├── Hero.jsx
        ├── Icons.jsx
        ├── MobileBottomBar.jsx # Legacy component (not currently mounted)
        ├── Reels.jsx
        ├── ReelsToDiariesTransition.jsx
        ├── ScrollManager.jsx
        └── VisitUs.jsx
```

---

## Quick Customisation

- **Edit products, links, address, hours, reels, gallery, and client diaries:** Update [src/data/boutiqueData.js](src/data/boutiqueData.js). Strings containing `[Placeholder` are automatically hidden from the live UI until replaced.
- **Toggle Lenis smooth scrolling off/on:** Set `ENABLE_SMOOTH_SCROLL` to `false` or `true` in [src/config/smoothScroll.js](src/config/smoothScroll.js).

---

## Local Development & Build

```bash
# Install dependencies
npm install

# Start dev server (with LAN access)
npm run dev -- --host

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Deployment (Vercel)

- Framework preset: **Vite**
- Build command: `npm run build`
- Output directory: `dist`
- [vercel.json](vercel.json) configures:
  - `/assets/(.*)` → `Cache-Control: public, max-age=31536000, immutable`
  - `/index.html` → `Cache-Control: public, max-age=0, must-revalidate`
  - SPA rewrite `/(.*)` → `/index.html` so direct links and refreshes work on `/about`, `/collections`, and `/collections/:slug`.

> **Note:** No `localStorage` and no service worker are used.
