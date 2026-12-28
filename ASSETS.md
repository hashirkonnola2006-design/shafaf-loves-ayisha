# Visual Assets Inventory (`/public/assets/`)

All assets below follow the approved `hero_2.png` visual direction: soft-focus Portra 400 analog film photography blended with hand-painted watercolor and aged gold-leaf illustration on handmade cotton paper, warm ivory/cream/champagne/honey-gold/faint-blush palette, matte finish, fine grain, and zero CGI/plastic edges.

All image assets live in `/public/assets/` (optimized WebP plus JPEG Open Graph card) alongside `/public/favicon.svg`.

---

## Style Block Applied to Generated Prompts

> Soft-focus analog film photograph blended with hand-painted watercolour and aged gold-leaf illustration, Portra 400 feel, gentle halation and bloom, fine film grain, lifted blacks, matte finish, soft natural edges, light vintage diffusion, nothing razor sharp. Palette: warm ivory, cream, champagne, soft honey gold, faint blush. Handmade cotton paper texture. Not CGI, not 3D, not HDR, not plastic, not glossy, not oversharpened.

---

## Group A — Full-Bleed Backgrounds (`9:20` `1080×2400` + `1024×1024` Seamless Textures)

> **Regeneration note:** Direct `generate_image` API calls returned `HTTP 429 RESOURCE_EXHAUSTED` (quota resets in ~3h16m; also max supported generator ratio is `9:16`, not `9:20`). Therefore, every full-bleed background below was re-mastered cleanly from the native high-resolution masters (`1024×1024`, `941×1672`, `896×1200`, `768×1376`) into `1080×2400` (`9:20`) with extended seamless sky/marble/cotton-paper bleed and an `80%W × 70%H` central safe zone, plus `1024×1024` period-matched seamless tiling.

| File | Dimensions | Size | Prompt & Composition Summary |
|---|---:|---:|---|
| `hero-sky-mosque.webp` | 1080×2400 | 204.9 KB | Crisp Portra-400 `9:20` golden-hour white marble mosque/minarets & reflective courtyard extended cleanly sky-up and floor-down (no mushy blur). |
| `date-arch-backdrop.webp` | 1080×2400 | 76.7 KB | Full-bleed sculpted beveled Islamic scalloped-ogee cotton-paper arch niche with subtle bottom-left champagne paper wave (generated matching Date reference + style block, extended cleanly to `9:20`). |
| `paper-texture-cream.webp` | 1024×1024 | 19.8 KB | Illumination-leveled, toroidal-blended `1024×1024` handmade warm-ivory cotton paper tile (`#F6ECDB`) with zero seams at `1920px+` width. |
| `paper-pattern-geometric.webp` | 1024×1024 | 56.4 KB | Clean interior eight-point-star Islamic girih watermark (`~255×256px` natural period) composited seamlessly over the `1024×1024` cotton-paper tile for zero grid seams across full-bleed sections. |
| `twilight-sky.webp` | 1080×2400 | 69.4 KB | Extended `9:20` dusty-rose to champagne-cream twilight sky with painted clouds and upper stars cleanly reaching all four edges. |
| `venue-golden-hour.webp` | 1080×2400 | 120.2 KB | Grand Arabic pavilion with glowing arched entrances and palms centered inside the `80%W × 70%H` safe zone, extended golden sky above and glossy courtyard marble floor reflection below. |
| `film-grain.webp` | 160×160 | 6.9 KB | Seamless monochromatic Portra-400 fine film grain tile (`7%` overlay opacity across stage & backdrop). |

---

## Group B — Transparent Cut-Outs & Painted Illustrations

| File | Dimensions | Size | Prompt / Origin Summary |
|---|---:|---:|---|
| `arch-frame.webp` | 1080×2520 | 218.2 KB | Sunlit photographic carved cream-travertine Moorish archway (`9:21` tall columns, chroma-keyed from `#00FF00` + warm bounce light matching the mosque courtyard lighting). |
| `flowers-top-left.webp` | 380×380 | 31.7 KB | Top-left hanging cluster of ivory roses, cream peonies, baby's breath, and warm olive leaves; chroma-keyed + edge spill-suppressed. |
| `flowers-top-right.webp` | 380×380 | 19.0 KB | Asymmetric top-right hanging cluster of ivory roses, peonies, baby's breath, and olive leaves; chroma-keyed + spill-suppressed. |
| `flowers-bottom-left.webp` | 400×400 | 28.5 KB | Rising bottom-left ivory rose & peony arrangement with soft out-of-focus foreground blossoms. |
| `flowers-bottom-right.webp` | 400×400 | 22.7 KB | Rising bottom-right ivory rose & baby's breath cluster with soft shallow-depth petals. |
| `couple-back.webp` | 760×1006 | 123.5 KB | High-resolution grooming sherwani & trailing embroidered lace veil cutout (`4×` pixel clarity boost, clean chroma matte & spill suppression). |
| `lantern-a.webp` | 281×1524 | 70.3 KB | High-resolution ornate pierced brass hexagonal lantern with glowing candle core & full vertical chain extending behind the carved arch soffit. |
| `lantern-b.webp` | 258×1447 | 73.9 KB | Matching heritage slim-proportion warm honey-amber brass pierced hanging lantern with extended full chain. |
| `lantern-c.webp` | 75×255 | 6.0 KB | Petite teardrop filigree antique brass hanging lantern with chain (composited from `hero 1/2` brass filigree dome and lower finial). |
| `lantern-glow.webp` | 256×256 | 3.6 KB | Warm honey-amber radial film halation glow sprite for flickering lantern light. |
| `petal-1.webp` | 110×110 | 4.1 KB | Soft translucent ivory rose petal (isolated cleanly via GrabCut from envelope reference). |
| `petal-2.webp` | 110×110 | 3.6 KB | Warm champagne-ivory rose petal (isolated cleanly via GrabCut from envelope reference). |
| `petal-3.webp` | 110×110 | 5.5 KB | Delicate open ivory rosebud sprite for floating petals and confetti. |
| `sparkle-1.webp` | 96×96 | 1.0 KB | Soft 4-ray aged gold-leaf glint sprite with gentle film bloom. |
| `sparkle-2.webp` | 96×96 | 1.4 KB | Warm champagne bokeh gold-dust orb sprite. |
| `garland-divider.webp` | 840×140 | 12.7 KB | Symmetrical aged gold-leaf floral divider combining painted botanical leaves, central arabesque crest, and real ivory rosebuds. |
| `ornament-flourish.webp` | 444×57 | 1.8 KB | Centered symmetrical gold Islamic dome-crest horizontal flourish (extracted from `hero 2.png`). |
| `crescent-moon.webp` | 240×240 | 6.2 KB | Hand-painted watercolor and mottled aged gold-leaf crescent moon with soft cotton-paper tooth. |
| `star-1.webp` | 120×120 | 2.6 KB | Hand-painted 4-point aged gold-leaf star sprite. |
| `star-2.webp` | 120×120 | 3.9 KB | Hand-painted 8-point gold star sprite. |
| `star-3.webp` | 120×120 | 2.6 KB | Hand-painted 5-point antique gold star sprite. |
| `mihrab-card-frame.webp` | 280×392 | 13.3 KB | Die-cut tall rounded mihrab card frame in handmade cream cotton paper with double aged gold-leaf border, apex finial, and transparent inner window. |
| `date-card-ogee-frame.webp` | 600×760 | 37.5 KB | Crisp double-line matte champagne-gold pointed-ogee cotton-paper arch frame cutout (`#00FF00` chroma-keyed + spill-suppressed) for the 3 Date cards. |
| `date-foliage-tl.webp` | 640×640 | 123.5 KB | Soft-focus sunlit olive & bay laurel watercolor branches with blurred receding shadows for top-left Date corner (`RGBA` clean white matte un-mixing). |
| `date-foliage-br.webp` | 640×640 | 47.1 KB | Out-of-focus backlit olive-sepia botanical branch spray for the bottom-right Date corner. |
| `date-lantern-delicate.webp` | 190×820 | 29.1 KB | Slender pierced antique brass hanging lantern with frosted warm candle core and long fine vertical link chain on clean alpha. |
| `timeline-coffee.webp` | 320×320 | 13.3 KB | Hand-painted watercolor & gold-leaf Arabic dallah coffee pot with finjan cups on soft blush-cream circle. |
| `timeline-bride.webp` | 320×320 | 12.9 KB | Hand-painted watercolor & gold-leaf veiled bride silhouette with ivory rose bouquet on soft blush-cream circle. |
| `timeline-nikkah.webp` | 320×320 | 14.0 KB | Hand-painted watercolor & gold-leaf scalloped mosque arch with interlocked rings on soft blush-cream circle. |
| `timeline-prayer.webp` | 320×320 | 13.8 KB | Hand-painted watercolor & gold-leaf prayer mat (*sajjada*), crescent moon, and beaded *tasbih* on soft blush-cream circle. |
| `timeline-feast.webp` | 320×320 | 13.0 KB | Hand-painted watercolor & gold-leaf domed serving dish with curling steam and dates on soft blush-cream circle. |
| `timeline-farewell.webp` | 320×320 | 12.9 KB | Hand-painted watercolor & gold-leaf ribboned keepsake gift box with farewell sparkles on soft blush-cream circle. |
| `footer-flowers.webp` | 680×227 | 45.8 KB | Wide low horizontal garland of ivory roses, peonies, baby's breath, and sage leaves composited seamlessly for the page footer. |

---

## Step 2 — `9:20` Envelope Opening Layers, Video Frame & Metadata Assets

| File | Dimensions | Size | Description |
|---|---:|---:|---|
| `envelope-cover.webp` | 1080×2400 | 332.0 KB | Full-bleed `9:20` ivory cotton-paper envelope first frame (`S & A` gold wax seal centered at exact `50%, 50%`, floral blind-embossing fading smoothly into edge-to-edge cotton grain bleed). Prompt: top-down cream cotton envelope, X-fold seams at dead center, antique gold `S & A` wax seal centered in `80%W × 70%H` safe zone + style block. |
| `intro-poster.webp` | 1080×2400 | 268.7 KB | Full-bleed `9:20` video poster matching `envelope-cover.webp` (`object-position: 50% 50%`) for zero layout jump when `introVideoUrl` plays. |
| `envelope-top-flap.webp` | 1080×2400 | 139.9 KB | Matching `9:20` upper triangular embossed floral flap and top half of jagged-split `"S & A"` wax seal (`object-fit: cover; object-position: 50% 50%`). |
| `envelope-inner-foil.webp` | 1080×2400 | 15.3 KB | Matching `9:20` warm champagne-gold textured triangle lining rendered on the backface of the rising flap. |
| `envelope-body.webp` | 1080×2400 | 188.3 KB | Matching `9:20` lower/side cotton-paper envelope pocket with bottom half of split wax seal and glowing golden pocket interior. |
| `intro-last-frame.webp` | 1080×2400 | 9.5 KB | Matching `9:20` radiant golden-white film bloom end frame for seamless crossfade transition into Hero. |
| `og-image.jpg` | 1200×630 | 99.5 KB | Open Graph social preview card featuring golden-hour mosque, couple walking on wet marble, and corner roses. |
| `/public/favicon.svg` | vector | <1 KB | Warm ivory rounded icon with gold-gradient crescent moon and star. |


## Widescreen PC Assets (`16:9` `1920×1080`)

| File | Dimensions | Size | Description |
|---|---:|---:|---|
| `hero-desktop-mosque.webp` | 1920×1080 | 118.0 KB | Clarified `16:9` golden-hour white marble mosque courtyard panorama with colonnades, palms, sunlit upper sky, and crisp marble reflections (`<picture>` `min-width: 1025px`). |
| `hero-desktop-arch.webp` | 1920×1080 | 90.7 KB | Warm golden-hour sunlit marble-harmonized `16:9` carved Moorish palace archway cutout (`RGBA`, chroma-keyed from `#00FF00` with spill suppression) framing full PC Hero. |
| `twilight-desktop-sky.webp` | 1920×1080 | 31.7 KB | Widescreen painterly dusk twilight sky with clouds and fine stars fading cleanly to `#f6ecdb` at top & bottom (`<picture>` `min-width: 1025px`). |
| `date-desktop-arch-backdrop.webp` | 1920×1080 | 37.2 KB | Widescreen `16:9` sculpted beveled cotton-paper scalloped-ogee arch niche with bottom-left champagne paper wave (`<picture>` `min-width: 1025px`). |
| `envelope-desktop-cover.webp` | 1920×1080 | 184.1 KB | Widescreen top-down cotton-paper desk flatlay featuring a blind-embossed cream envelope sealed with centered antique gold `S & A` wax seal (`<picture>` `min-width: 1025px`). |
| `envelope-desktop-body.webp` | 1920×1080 | 147.2 KB | Split `16:9` flatlay pocket with glowing honey-cream interior and bottom wax seal half for 3D PC flap reveal. |
| `envelope-desktop-top-flap.webp` | 1920×1080 | 38.6 KB | Transparent `RGBA` top envelope triangle flap + upper wax seal half hinged along the top fold crease (`y = 13.8%`). |
| `envelope-desktop-inner-foil.webp` | 1920×1080 | 17.2 KB | Warm champagne textured foil triangle backface revealed as the PC envelope flap opens in 3D. |

| `hero-desktop-right-arch.webp` | 940×1080 | 59.5 KB | Sculpted cream-relief scalloped-ogee Islamic archway with blind-embossed ivory rose spandrels, burnished antique gold cusp trim, and feathered left cotton-paper edge for split PC Hero (`min-width: 1025px`). |
| `hero-desktop-emboss-rose.webp` | 680×680 | 106.2 KB | Minimalist tone-on-tone blind-debossed ivory rose & stems vignette anchored cleanly in the bottom-left PC Hero stationery corner. |
