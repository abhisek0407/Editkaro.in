# Editkaro.in — Portfolio Website

A visually-driven, animation-forward portfolio site built for **Editkaro.in**, a social media marketing and video editing agency. Built as a mini-project for VaultofCodes, showcasing the agency's work across short-form, long-form, gaming, football edits, eCommerce ads, documentary, color grading, and anime categories.

**Live preview:** _add your deployed link here once hosted_

---

## Concept

Since Editkaro.in is a video-editing studio, the site's design language borrows directly from editing software UI — timecodes as navigation labels, a scrubber synced to scroll, a playhead cursor, and chapter-style category filters — rather than a generic template layout.

## Features

- **Category filtering** — switch between 8 work categories (Short-Form, Long-Form, Gaming, Football Edits, eCommerce Ads, Documentary, Color Grading, Anime) with animated transitions
- **Lightbox video player** — click any thumbnail to open a modal video player
- **Scroll-triggered reveal animations** — sections and cards fade/rise into view as you scroll
- **Hero scrubber bar** — a timeline-style progress bar synced to page scroll
- **Masked word-by-word title reveal** — hero headline animates in on load
- **Content marquee ticker** — scrolling strip of category names
- **3D tilt on thumbnails** — cards tilt toward the cursor on hover
- **Chromatic-aberration hover glitch** — red/lime color-split effect on thumbnail hover
- **Magnetic buttons** — CTAs pull slightly toward the cursor
- **Film grain overlay** — subtle animated texture for a cinematic feel
- **Fully responsive** — mobile, tablet, and desktop layouts with a dedicated mobile nav
- **Accessible** — keyboard-navigable lightbox, focus management, `aria-*` attributes, and full `prefers-reduced-motion` support
- **No-JS failsafe** — content is visible by default; JavaScript only enhances with animation, so nothing breaks if a script fails to load

## Tech Stack

- HTML5
- CSS3 (custom properties, Grid, Flexbox, `clamp()`, no frameworks)
- Vanilla JavaScript (no libraries or build step required)
- Google Fonts: Archivo Black, Inter, JetBrains Mono

## Project Structure

```
├── index.html      # Page structure and content
├── styles.css      # All styling, animations, and responsive rules
├── scripts.js       # Interactivity: filtering, lightbox, scroll effects
├── videos/         # (create this folder) — add your video files here
└── README.md
```

## Setup

No build tools or dependencies required.

1. Clone or download this repository
2. Open `index.html` directly in a browser, **or** serve it locally:
   ```bash
   npx serve .
   ```
3. Done — it's a static site.

## Adding Real Video Content

Each video card in `index.html` has an empty `data-video` attribute:

```html
<button class="video-thumb" data-video="" aria-label="Play: Hook in 3 Seconds">
```

Add a path or URL to your video file:

```html
<button class="video-thumb" data-video="videos/hook-in-3-seconds.mp4" aria-label="Play: Hook in 3 Seconds">
```

**Recommended format:** MP4 (H.264 video + AAC audio) for the widest browser support. Keep individual clips short (10–30s) and compressed (under ~15–20MB) for good page performance.

## Deployment

This is a static site and deploys anywhere for free:

- **Netlify / Vercel** — drag and drop the project folder, or connect the GitHub repo for auto-deploys
- **GitHub Pages** — push to a repo, enable Pages in Settings, point it at the `main` branch

## Credits

Built as a mini-project assignment for [VaultofCodes](https://www.vaultofcodes.in/), for the client Editkaro.in.

## License

This project is for educational/portfolio purposes.
