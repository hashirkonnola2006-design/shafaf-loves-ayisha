# Opening Video Prompts (Veo / Vertical 9:20 Full-Bleed)

Use this specification to manually generate the 8-second `1080x2400` (`9:20`) or `1080x1920` (`9:16`) vertical opening video in Google Veo using `/public/assets/envelope-cover.webp` (or `/public/assets/intro-poster.webp`) as the exact first frame so the envelope cotton texture reaches all four outer edges with the `"S & A"` wax seal dead-center `(50%, 50%)`.

---

## 1. First-Frame Prompt

> A flat, front-facing, top-down luxury handmade cotton-paper envelope in tone-on-tone warm ivory (#FAF2E4) with an X-shaped triangular flap fold meeting cleanly at the center, fine botanical blind-embossed ivory roses and baby's breath on the top and bottom triangles, two loose translucent ivory rose petals, subtle flecks of champagne gold dust, and a round matte ivory/champagne wax seal at the exact center stamped with the embossed monogram "S & A" in thin champagne-gold foil script.
>
> **Style:** Soft-focus analog film photograph blended with hand-painted watercolour and aged gold-leaf illustration, Portra 400 feel, gentle halation and bloom, fine film grain, lifted blacks, matte finish, soft natural edges, light vintage diffusion, nothing razor sharp. Palette: warm ivory, cream, champagne, soft honey gold, faint blush. Handmade cotton paper texture. Not CGI, not 3D, not HDR, not plastic, not glossy, not oversharpened.

---

## 2. Veo Image-to-Video Motion Prompt (8 seconds, 9:16, 1080x1920)

> Locked top-down macro view starting on the exact first frame of the luxury ivory cotton-paper envelope sealed with the "S & A" wax seal.
>
> - **0–2s:** Almost completely still; soft warm golden-hour sunlight enters gently from the upper left as tiny gold-dust sparkles begin to glimmer softly across the embossed ivory florals. Imperceptibly slow 3% smooth camera push-in.
> - **2–5s:** Fine champagne sparkles twinkle gently across the floral embossing, a warm drifting highlight glides slowly across the handmade cotton paper grain, and the gold monogram "S & A" catches a soft metallic shimmer.
> - **5–6s:** A thin thread of radiant warm golden light emerges beneath the wax seal along the diagonal X-fold seams where the flaps meet; the wax seal glows softly from within.
> - **6–8s:** The wax seal splits cleanly in half; the top half lifts away attached to the upper triangular flap, which peels upward toward the top edge in silky slow motion. Radiant warm honey-gold light with soft god-rays and a gentle vintage anamorphic flare pours out along the opening diagonal flaps. The inside lining of the rising flap glows warm champagne gold, and the shot ends in a serene, bright golden-white film bloom filling the frame.

---

## 3. Negative Prompt

> phone, smartphone, hands, fingers, cursor, UI elements, bezel, frame border, extra text, extra letters, falling petals, shaky camera, camera pan, dark background, black void, distorted monogram, morphing letters, CGI gloss, harsh 3D render, oversharpened edges.

---

## 4. Target Export & Web Integration Notes

- **Resolution:** `1080x2400` (`9:20`, or `1080x1920` `9:16` scaled via `object-fit: cover; object-position: 50% 50%`), `24fps` or `30fps`
- **Formats:**
  - `public/assets/intro-envelope.mp4` (H.264 / `yuv420p`, CRF ~24–26, target `< 3 MB`)
  - `public/assets/intro-envelope.webm` (VP9 optional smaller fallback)
  - `public/assets/intro-poster.webp` (`1080x2400` first frame)
  - `public/assets/intro-last-frame.webp` (`1080x2400` golden-white bloom end frame)
- Note: Because a Veo video generation tool is not connected in this environment (and `generate_image` hit quota limit), the site uses the matching `1080x2400` (`9:20`) poster (`intro-poster.webp`), last-frame bloom (`intro-last-frame.webp`), and layered cotton-paper sequence (`envelope-cover.webp`, `envelope-top-flap.webp`, `envelope-inner-foil.webp`, `envelope-body.webp`) with `object-fit: cover; object-position: 50% 50%`. Once you drop an exported `intro-envelope.mp4` into `public/assets/` and set `introVideoUrl` in `src/config.ts`, `<video>` fills `100vw x 100svh` with `object-fit: cover` and crossfades cleanly through `intro-last-frame.webp` into Hero.
