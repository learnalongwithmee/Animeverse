# ⛩️ AnimeVerse

A modern anime collection website — and the application at the heart of a complete, production-inspired DevOps journey (Docker → Kubernetes → AWS → Monitoring → Logging → CI/CD).

## Tech Stack

- **HTML5** — structure (semantic markup)
- **CSS3** — violet & black theme, animations, fully responsive
- **Vanilla JavaScript** — search, genre filters, dynamic rendering, scroll animations
- No frameworks, no build step — the app is a pure static site (deliberate choice: it keeps the DevOps phases focused on DevOps).

## Project Structure

```
animeverse/
├── index.html          # Page structure (empty containers for dynamic sections)
├── css/
│   └── style.css       # Design tokens, components, animations, breakpoints
├── js/
│   ├── data.js         # Data layer — the anime catalog (content only)
│   └── app.js          # UI logic — state → filter → render
└── README.md
```

## Features

- Animated hero landing page with floating gradient orbs
- Live search (title + genre)
- Trending Top 5 with Netflix-style rank numerals
- Category browser (genres derived automatically from the data)
- Featured "Anime of the Season" spotlight
- Anime cards with hover-reveal synopsis + watchlist toggle
- Mobile navigation with hamburger menu
- Scroll-reveal animations (IntersectionObserver)
- Accessible: keyboard focus styles, `aria` attributes, `prefers-reduced-motion` support

## Quick Look

Open `index.html` in any modern browser. (Proper local serving, testing, and verification are covered in **Phase 2** of the series.)

## DevOps Roadmap

- [x] **Phase 1** — Build the application
- [ ] Phase 2 — Local development & testing
- [ ] Phase 3 — Docker
- [ ] Phase 4 — Demonstrating Docker limitations
- [ ] Phase 5 — Kubernetes
- [ ] Phase 6 — AWS deployment
- [ ] Phase 7 — Load testing
- [ ] Phase 8 — Monitoring (Prometheus + Grafana)
- [ ] Phase 9 — Centralized logging
- [ ] Phase 10 — CI/CD (Azure DevOps)

---

*All anime titles referenced are factual metadata and belong to their respective creators. Card artwork is original CSS gradient art — no copyrighted images are used.*
