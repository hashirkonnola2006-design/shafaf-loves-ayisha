# Shafaf & Ayisha — Nikkah Invitation Website

A mobile-first, luxury analog-film Nikkah ceremony invitation built with Vite, React, TypeScript, and GSAP, modeled closely on the approved `hero_2.png` visual direction (soft Portra-400 aesthetic, warm ivory/champagne/honey-gold palette, layered Moorish arch, ivory roses, swaying brass lanterns, and tactile handmade cotton-paper textures).

---

## Features & Sections

- **Opening Envelope Sequence (`IntroSequence.tsx`)**: Full-screen cotton-paper envelope cover with `S & A` wax seal, tap-to-open hint (unlocks Web Audio), 8-second layered 3D flap peel animation with splitting wax seal, golden god-rays, and smooth bloom crossfade into the Hero (plus a `Skip` button and optional `<video>` support via `VIDEO_PROMPT.md`).
- **Hero (`HeroSection.tsx`)**: Multi-layer parallax composition matching `hero_2.png` — golden-hour mosque background with 20s slow zoom and sun pulse, couple walking with watery marble reflection, hanging antique brass lanterns swaying gently with flickering glow, carved scalloped arch frame, corner floral clusters, floating rose petals/gold dust canvas (`<= 22` GPU particles), and blur-to-sharp reveal of `"Shafaf & Ayisha"`.
- **The Date (`DateScratchSection.tsx`)**: Seamless geometric-watermark cream paper, crescent & stars, and three die-cut mihrab arch cards (`Day`, `Month`, `Year`) with champagne-foil pointer-event scratch canvases that lock page scrolling only inside each card, auto-clear at `>= 40%` scratched with a sparkle burst, and celebrate full reveal with petal confetti and soft haptic feedback.
- **Event Details (`TimelineSection.tsx`)**: GSAP ScrollTrigger-scrubbed central gold-leaf spine drawing downward on scroll, illuminating nodes as reached, with alternating left/right schedule entries and hand-painted watercolor/gold-leaf icons.
- **Countdown (`CountdownSection.tsx`)**: Dusk sky with crescent moon, twinkling stars, three swaying lanterns, and frosted-paper panel displaying a live `tabular-nums` countdown computed from `eventDateISO` (or `"Alhamdulillah, the celebration has begun"` once passed).
- **Location & Footer (`LocationFooterSection.tsx`)**: Arch-cropped golden-hour venue image, `"Open in Maps"` deep link, `"Add to Calendar"` `.ics` file download, closing script, and floral footer garland.
- **Extras**: Floating gold sound toggle (off by default; plays `audioFile` if set or a built-in Web Audio ambient chime), native Web Share / copy-link button, Open Graph meta tags, SVG crescent favicon, safe-area insets, zero horizontal overflow, and full `prefers-reduced-motion` support.

---

## Quick Start

```bash
npm install
npm run dev
```

Build and preview production output:

```bash
npm run build
npm run preview
```

---

## How to Edit `/src/config.ts`

Every editable value lives in [`src/config.ts`](src/config.ts):

- `names`: `{ groom, bride, connector }` — displayed in the Hero and closing footer.
- `eventDateISO`: ISO-8601 date-time string with timezone offset (for example `"2027-01-17T11:00:00+05:30"`). Used for the live countdown and `.ics` calendar export.
- `eventDurationHours`: Duration in hours for the generated `.ics` calendar event.
- `dateDisplay`: `{ day, month, year }` — values revealed inside the three scratch cards.
- `timeline`: Array of `{ time, title, iconKey }`. Valid `iconKey` values are `'coffee' | 'bride' | 'nikkah' | 'prayer' | 'feast' | 'farewell'`.
- `venueName`, `venueAddress`, `mapsUrl`, `dateTimeLine`: Displayed in the Location section and used inside the calendar `.ics` file.
- `audioFile` *(optional)*: Path in `/public/` (e.g. `"/assets/nasheed.mp3"`). When omitted or empty, toggling sound ON plays a gentle built-in Web Audio ambient chime.
- `introVideoUrl` *(optional)*: Path in `/public/` (e.g. `"/assets/intro-envelope.mp4"`) if you generate and drop in the Veo video described in [`VIDEO_PROMPT.md`](VIDEO_PROMPT.md).
- `shareText` & `creditLine`: Used in the native Share sheet and quiet footer credit.

---

## How to Swap Visual Assets

All images live in `/public/assets/`. See [`ASSETS.md`](ASSETS.md) for exact dimensions and descriptions.

- To replace any illustration or photo, drop a `.webp` (or update the path in `src/config.ts` / component `src`) with matching aspect ratio.
- Keep transparent cutouts (`arch-frame.webp`, `couple-back.webp`, `flowers-*.webp`, `lantern-*.webp`, `mihrab-card-frame.webp`, `timeline-*.webp`) as RGBA WebP or PNG.
- To replace the opening envelope video with a rendered Veo MP4, generate the video using the prompts in [`VIDEO_PROMPT.md`](VIDEO_PROMPT.md), save it under `/public/assets/intro-envelope.mp4`, and set `introVideoUrl: '/assets/intro-envelope.mp4'` in `src/config.ts`.

---

## Documented Assumptions & Decisions

1. **Event Date & Venue Details**: Placeholder values (`17 January 2027 · 11:00 AM IST`, `Al-Noor Grand Pavilion`, `Marine Drive, Kochi`) are set in `src/config.ts` so the live countdown, calendar export, and map button work immediately out of the box and can be replaced in one edit.
2. **Opening Envelope Animation**: Because a Veo video tool was unavailable in this environment, the exact 8-second envelope choreography (macro push-in, twinkling sparkles, diagonal seam glow, wax seal split, 3D flap peel with gold inner foil, god-rays, and golden-white bloom crossfade) is implemented as a lightweight GPU-accelerated code animation using layered assets derived from `Elegant Gold-Sealed Floral Invitation.png`, with `/VIDEO_PROMPT.md` documented for optional manual Veo generation.
3. **Desktop Framing**: Viewports wider than `450px` center the invitation inside a `430px` phone-width column over a soft blurred ivory golden-hour backdrop so desktop visitors share the mobile art-directed layout.

---

## Deploy to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket (or use the Vercel CLI).
2. Import the project in [Vercel](https://vercel.com):
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Deploy — or run directly from your terminal:

```bash
npm i -g vercel
vercel --prod
```
