# Mobile & Responsive Layout Audit

Baseline audit conducted against the running dev server across all 9 target viewports (`320x568`, `360x640`, `375x667`, `390x844`, `393x852`, `412x915`, `430x932`, `768x1024`, `1280x800`) prior to applying responsive layout fixes.

---

## 1. Root Causes Found (Before Fixes)

1. **Premature Shell Column Breakpoint (`450px` instead of `520px`)**
   - `src/styles/global.css` used `@media (max-width: 450px)` to remove `max-width: 430px` and box shadows, causing screens between `451px` and `520px` (narrow desktop windows, wide phones/foldables) to drop into a narrow centered column with empty ivory side gutters and borders instead of filling `100%` edge-to-edge.
   - `IntroSequence.css` `.intro-overlay` and `.floating-hud` / `.film-*` overlays also broke at `450px` independently, and lacked a unified shell width token (`width: min(100%, 430px)` above `520px`).

2. **Viewport Height & Fluid Unit Gaps**
   - `global.css` lacked `width: 100%; overflow-x: hidden;` on `html, body`, global `img { max-width: 100%; height: auto; }`, `--vh-full: 100svh` (with `100vh` fallback and `100dvh` progressive support), and a shell-relative proportional scale unit (`--u: calc(min(100vw, 430px) / 100)`).
   - Fixed pixel offsets (`left: -14px`, `max-width: 235px`, `width: 118px`, `height: 170px`, `padding: 156px`) prevented elements from scaling harmoniously across `320px`, `390px`, `430px`, and `520px`.

3. **Hero Layers Scaled Independently Instead of One Fixed-Aspect `9 / 19.5` Stage**
   - `.hero-section` had `min-height: 620px; max-height: 980px;` and positioned the arch (`object-fit: cover` independently), flowers, lanterns, names, couple, and scroll cue relative to viewport edges rather than one unified `9 / 19.5` stage.
   - **Observed breakages in `audit_before`:**
     - At `320x568`: `heroHeight = 620px > 568px`; `"Scroll down"` bottom sat at `602px` (clipped below the fold!), and the couple overlapped the bottom scroll cue.
     - At `320x568` through `1280x800`: the `Shafaf &` names box (`left: 240..513` at `768x1024`) collided directly with the hanging brass lanterns (`lanternL.right = 281`, `lanternR.left = 475` at `768x1024`, overlapping by ~40px on each side!).
     - Capital `"S"` in `Great Vibes` clipped its left swash on `.hero-names` because `background-clip: text` was applied to the flex container rather than padded inline-block lines.

4. **The Date Section & Canvas DPR Handling**
   - `.date-section` had no `min-height: 100svh` and lacked vertical centering, while `.date-cards-grid` was capped at `max-width: 392px` with `padding: 68px 18px`, leaving unused horizontal space on `412px–520px` screens.
   - `ScratchCard.tsx` initialized its scratch canvas once at fixed `240x336` CSS pixels without multiplying by `window.devicePixelRatio` or resizing/redrawing on viewport/orientation changes.

5. **Event Details Timeline**
   - `.timeline-list` was capped at `max-width: 396px`, `.timeline-card` had asymmetric horizontal padding, `.timeline-title` lacked `text-wrap: balance`, and at `320x568` `"Dhuhr Prayer & Dua"` wrapped onto 3 lines (`height: 84px`) while other titles wrapped inconsistently (`57px`).

6. **Countdown Card Overlapping Lanterns & Inline Separators**
   - `.cd-lantern` hanging height extended `58px` **into** the top of `.countdown-panel` at all 9 viewports (`cdLanternOverlapPx: 57–58px`).
   - `.countdown-grid` used flex with inline `:` separator nodes instead of a 4-column CSS grid with absolute colon separators; `.countdown-label` used `letter-spacing: 0.14em` and `11.84px` (`0.74rem`), crowding `320px` screens, and `"The Celebration Begins"` lacked `text-wrap: balance`.

7. **Location + Footer Proportions**
   - `.venue-arch-frame` lacked `max-height: 46svh` (`width: 84%; max-width: 300px`), making the card tall on `568px`–`640px` phones.
   - Action buttons were capped at `max-width: 248px` with `min-height: 46px` instead of full inner width and `min-height: 52px` (`12px` gap).
   - `.closing-names` rendered `"Shafaf & Ayisha"` without thin spaces / baseline-aligned smaller ampersand, and `.footer-garland-img` used `width: calc(100% + 36px); margin: 4px -18px 0;`, slightly cropping left/right petals.

8. **Decorative Elements Extending Beyond Bounds**
   - Although `overflow-x: clip` masked horizontal scrollbars (`scrollWidth === innerWidth`), elements like `.hero-bg-wrap` (`inset: -4%`), `.hero-flower-*` (`left/right: -14px`), `.date-corner-flower--*` (`left/right: -14px`), and `.cd-lantern-glow` (`width: 190%`) extended outside their containers' visible bounds.

---

## 2. Full-Bleed Redesign, 9:20 Assets & Visual Polish Applied

### Global Full-Bleed Layout (`src/styles/global.css`, `src/App.tsx`)
- Full-bleed `width: 100%` (zero gutters, zero side shadows, zero column constraints) across every viewport up to **`1024px`** (`320x568` through `1024x768`, including narrow `500–900px` desktop windows).
- Standardized fluid base unit `--u: calc(min(100vw, 520px) / 100)` (`460px` column unit above `1024px`) and `--vh-full` (`100vh` fallback -> `100dvh` -> `100svh`), with `html, body { width: 100%; overflow-x: clip; }` and `safe-area-inset-*` HUD/control offsets.
- Above **`1024px`** (`1280x800`, `1920x1080`): centered `width: min(100%, 460px)` column over an intentional `50px`-blurred, `scale(1.1)`, slightly darkened (`brightness(0.76)`) active backdrop (crossfading from `/assets/envelope-cover.webp` during intro to `/assets/hero-sky-mosque.webp` once revealed) + full-width film grain overlay.

### `9:20` / `9:21` Extended Assets & `1024x1024` Seamless Tiles (`ASSETS.md`, `VIDEO_PROMPT.md`)
- Note: `generate_image` API returned `HTTP 429 RESOURCE_EXHAUSTED` (and supports max `9:16`), so all full-bleed backgrounds (`hero-sky-mosque.webp`, `twilight-sky.webp`, `venue-golden-hour.webp`, `envelope-cover.webp`, `intro-poster.webp`, `envelope-top-flap.webp`, `envelope-inner-foil.webp`, `envelope-body.webp`, `intro-last-frame.webp`) were re-mastered cleanly into **`1080×2400` (`9:20`)** with edge-to-edge bleed and `80%W × 70%H` safe zones (with `arch-frame.webp` extended cleanly with premultiplied alpha to **`1080×2520` (`9:21`)**), plus **`1024×1024`** period-matched seamless `paper-texture-cream.webp` and `paper-pattern-geometric.webp`.

### Intro, Hero, Section Transitions & Audio
- **`IntroSequence.tsx` / `IntroSequence.css`**: Fixed `100vw x 100svh` (`--shell-width` x `--vh-full`) with `object-fit: cover; object-position: 50% 50%` so the `"S & A"` gold wax seal stays dead-center at every aspect ratio (`320x568` to `1920x1080`).
- **`HeroSection.tsx` / `HeroSection.css`**: Stage fills `100% x 100%` with `arch-frame.webp` (`z-index: 4`) spanning `100%` width touching both edges, brass lanterns layered in front (`z-index: 5`) inside the opening clear of names, couple anchored bottom-center scaled by `min(42cqw, 22cqh)`, and bottom parallax lift removed from `.hero-arch-frame` & `.hero-bot-flowers`.
- **Seamless Section Transitions & Date/Timeline/Countdown/Location**: Removed all hard `border-top` dividers; added `.hero-bottom-fade` + `.date-section::before` `#f6ecdb` gradient bridge and top/bottom `#f6ecdb` scrim dissolves on `.countdown-scrim`. Padded sections cleanly with `clamp(16px, 6vw, 32px)`, DPR-aware `ScratchCard` resizing, balanced `50%/50%` Timeline rows, uncropped `100%`-width footer floral garland, and full-width `>= 52px` buttons.
- **Audio (`src/utils/audio.ts`)**: Fixed `isPlaying` initialization order, awaited `AudioContext.resume()`, raised master gain (`0.08 -> 0.46`) through a dynamics compressor (`0.85` media volume), and added a continuous Hijaz/D-major plucked melody over a warm string pad.

---

## 3. After Verification Results (`screenshots/after/verify_after.json`)

| Viewport | `scrollWidth / innerWidth` | Overflow | Shell Width | Backdrop | Arch Full Span | Lantern Clear (L / R) | Scroll Cue Bottom | Couple Touches Cue | CD Gap | Touch Scratch |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `320x568` | `320 / 320` | No | `320px` | Off | Yes | `17px / 23px` | `562 / 568` | No | `88px` | — |
| `360x640` | `360 / 360` | No | `360px` | Off | Yes | `14px / 24px` | `634 / 640` | No | `110px` | `3/3` |
| `390x844` | `390 / 390` | No | `390px` | Off | Yes | `8px / 18px` | `834 / 844` | No | `189px` | `3/3` |
| `412x915` | `412 / 412` | No | `412px` | Off | Yes | `16px / 23px` | `905 / 915` | No | `236px` | — |
| `430x932` | `430 / 430` | No | `430px` | Off | Yes | `16px / 24px` | `922 / 932` | No | `240px` | — |
| `500x900` | `485 / 500` | No | `485px` *(100% body)* | Off | Yes | `18px / 27px` | `890 / 900` | No | `214px` | — |
| `600x900` | `585 / 600` | No | `585px` *(100% body)* | Off | Yes | `14px / 25px` | `890 / 900` | No | `204px` | — |
| `680x820_narrow_desktop` | `665 / 680` | No | `665px` *(100% body)* | Off | Yes | `47px / 57px` | `810 / 820` | No | `168px` | — |
| `768x1024` | `753 / 768` | No | `753px` *(100% body)* | Off | Yes | `62px / 72px` | `1014 / 1024` | No | `264px` | — |
| `1024x768` | `1009 / 1024` | No | `1009px` *(100% body)* | Off | Yes | `138px / 148px` | `760 / 768` | No | `144px` | — |
| `1280x800` | `1265 / 1280` | No | `460px` *(centered)* | On | Yes | `17px / 26px` | `790 / 800` | No | `139px` | — |
| `1920x1080` | `1905 / 1920` | No | `460px` *(centered)* | On | Yes | `17px / 26px` | `1070 / 1080` | No | `272px` | — |

*(Note: `500px–1024px` desktop Chromium allocates `15px` for the vertical scrollbar so `100%` of `document.body` width is `iw - 15px`, edge-to-edge with zero side gutters.)*

### Mobile Lighthouse Audit (`vite preview --port 4174`)
- **Performance**: `100`
- **Accessibility**: `100`
- **Best Practices**: `100`
- **SEO**: `100`
- **First Contentful Paint**: `0.8 s`
- **Largest Contentful Paint**: `0.8 s`
- **Total Blocking Time**: `0 ms`
- **Cumulative Layout Shift**: `0`
- **Speed Index**: `1.8 s`


## Date Section Redesign & Final Verification (`#the-date`)
- **Custom Artwork & Cutouts**:
  - Added sculpted scalloped-ogee cotton-paper backdrop (`public/assets/date-arch-backdrop.webp`, `1080x2400`) with seamless bottom-left champagne paper wave and edge-to-edge cream bleed.
  - Added pure RGBA cutouts for top-left & bottom-right dappled olive/bay-laurel foliage (`date-foliage-tl.webp`, `date-foliage-br.webp`), delicate hanging brass lanterns (`date-lantern-delicate.webp`), and pointed-ogee double-bevel card frame (`date-card-ogee-frame.webp`, `600x760`).
- **Layout & Interactive Scratch Fix**:
  - Updated `DateScratchSection.tsx`, `DateScratchSection.css`, and `ScratchCard.tsx` to match the celestial crest (`——— ✦ 🌙 ✦ ———`), hairline gold diamond dividers, pointed-ogee `clip-path` scratch foil window, and calibrated `checkScratchProgress()` interior bounds (`18%` horizontal inset, `30%` top / `12%` bottom vertical inset, `36%` reveal threshold).
- **Final Verification (after last edit)**:
  - **Build (`tsc && vite build`)**: Passed in `920ms`.
  - **12-Viewport Layout & Scratch Check (`320x568` to `1920x1080`)**: Zero horizontal overflow (`scrollWidth <= innerWidth`), full-bleed `<= 1024px`, centered `460px` stage + blurred backdrop `>= 1280px`, `archSpan=true`, `touchCue=false`, and touch scratch reveal `3/3` verified on both `360x640` and `390x844`.
  - **Lighthouse Mobile**: Performance `100`, Accessibility `100`, Best Practices `100`, SEO `100` (`FCP 0.8 s`, `LCP 0.8 s`, `TBT 0 ms`, `CLS 0.001`, `Speed Index 1.0 s`).


## Widescreen PC UI Redesign (`min-width: 1025px`) — Preserving Mobile (`<= 1024px`)
- **Full-Bleed Desktop Experience (`global.css`, `App.tsx`, `index.html`)**:
  - Removed the desktop `460px` boxed portrait column and blurred backdrop on `>= 1025px`, expanding `.invitation-shell` edge-to-edge (`100%` width).
  - Added a centered frosted glass chapter navigation bar (`.hud-desktop-nav`: `The Date · Schedule · Countdown · Location`) between the top-left Sound button and top-right Share button on PC (`display: none` up to `1024px`).
  - Preloaded viewport-specific envelope covers via `media` queries so mobile never downloads desktop `16:9` assets.
- **Section-by-Section PC Layout & `16:9` Artwork**:
  - **Intro (`IntroSequence`)**: Full-viewport `16:9` stationery desk flatlay with horizontal blind-embossed `"S & A"` wax-sealed envelope (`envelope-desktop-cover.webp`) and 3D hinge-matched upper flap peel (`transform-origin: 50% 13.8%` with split `envelope-desktop-body`, `envelope-desktop-top-flap`, `envelope-desktop-inner-foil`).
  - **Hero (`HeroSection`)**: `16:9` golden-hour mosque courtyard panorama (`hero-desktop-mosque.webp`) framed inside a chroma-keyed `16:9` carved marble palace archway (`hero-desktop-arch.webp`), single-line sweeping gold script lockup in upper sky, lanterns anchored cleanly to arch shoulders, and centered courtyard couple above `Scroll down`.
  - **The Date (`DateScratchSection`)**: Centered inside `date-desktop-arch-backdrop.webp` with spacious mouse/touch scratch cards (`180px–210px+` wide).
  - **Event Details (`TimelineSection`)**: Two-column frosted-ivory editorial milestone cards joined cleanly by horizontal gold hairline stems to the central GSAP spine.
  - **Countdown (`CountdownSection`)**: `16:9` twilight sky (`twilight-desktop-sky.webp`) with celestial moon & lanterns cleared below the floating nav pill above a wide `880px` frosted countdown panel.
  - **Location & Footer (`LocationFooterSection`)**: Side-by-side 2-column venue grid (gold-framed pavilion arch left, structured details card + horizontal CTAs right) and masked floral garland flanked by outer bottom rose arrangements.
- **Final Verification (post-last edit)**:
  - **Build (`tsc && vite build`)**: Passed in `944ms`.
  - **13-Viewport Check (`320x568` to `1920x1080`)**: Zero horizontal overflow, `touchCue=false`, `archSpan=true`, mobile touch scratch `3/3` (`360x640`, `390x844`), and desktop mouse scratch `3/3` (`1440x900`).
  - **Lighthouse Mobile**: Performance `100`, Accessibility `100`, Best Practices `100`, SEO `100` (`FCP 0.8 s`, `LCP 0.8 s`, `TBT 0 ms`, `CLS 0.001`, `Speed Index 1.1 s`).


## Hero Quality, Arch Material Cohesion, Lantern & Typography Polish
- **Sunlit Marble Arch & Crisp Mosque Courtyard Cohesion**:
  - Replaced the flat sketch-lined mobile arch with a sunlit carved cream-travertine marble archway cutout ([arch-frame.webp](file:///c:/Users/Lenovo/Desktop/adnan/shafaf%20loves%20ayisha/public/assets/arch-frame.webp), `1080×2520`) and harmonized the `16:9` PC arch ([hero-desktop-arch.webp](file:///c:/Users/Lenovo/Desktop/adnan/shafaf%20loves%20ayisha/public/assets/hero-desktop-arch.webp), `1920×1080`) with warm honey sunlight bounce and ambient stone drop shadow.
  - Upgraded the mobile mosque courtyard ([hero-sky-mosque.webp](file:///c:/Users/Lenovo/Desktop/adnan/shafaf%20loves%20ayisha/public/assets/hero-sky-mosque.webp), `1080×2400`) and PC panorama ([hero-desktop-mosque.webp](file:///c:/Users/Lenovo/Desktop/adnan/shafaf%20loves%20ayisha/public/assets/hero-desktop-mosque.webp), `1920×1080`) for crisp architectural detail and marble reflections.
- **High-Resolution Couple & Full-Chain Hanging Lanterns**:
  - Re-extracted the couple cutout at high resolution (`760×1006`, [couple-back.webp](file:///c:/Users/Lenovo/Desktop/adnan/shafaf%20loves%20ayisha/public/assets/couple-back.webp)) with a soft marble floor contact shadow (`.hero-couple-shadow`).
  - Upgraded the Hero lanterns ([lantern-a.webp](file:///c:/Users/Lenovo/Desktop/adnan/shafaf%20loves%20ayisha/public/assets/lantern-a.webp) `281×1524`, [lantern-b.webp](file:///c:/Users/Lenovo/Desktop/adnan/shafaf%20loves%20ayisha/public/assets/lantern-b.webp) `258×1447`) and placed `.hero-lanterns-layer` at `z-index: 3` behind the stone arch lip (`z-index: 4`) so their vertical brass link chains extend seamlessly up into the carved marble arch soffit.
- **Larger, High-Contrast Names Lockup**:
  - Deepened the burnished antique gold-leaf gradient and sunlit halo scrim behind **Shafaf & Ayisha** and **Welcome to the Nikkah Ceremony of** across both Mobile and PC hero styles.
- **Final Verification (after final edit)**:
  - `tsc && vite build`: Passed in `955ms`.
  - **13-Viewport Check (`320x568` through `1920x1080`)**: Zero horizontal overflow, `archSpan=true`, `touchCue=false`, and `scratch=3/3` on Mobile (`360x640`, `390x844`) & Desktop (`1440x900`).
  - **Lighthouse Mobile**: Performance `100`, Accessibility `100`, Best Practices `100`, SEO `100` (`FCP 0.8 s`, `LCP 0.8 s`, `TBT 0 ms`, `CLS 0.001`, `Speed Index 1.1 s`).


## PC Hero Asymmetric Split Redesign (`min-width: 1025px`) & Rose Lounge Map Integration
- **Asymmetric Split-Arch PC Hero (`App.tsx`, `global.css`, `HeroSection.tsx`, `HeroSection.css`)**:
  - Redesigned `min-width: 1025px` Hero into an asymmetric two-zone spread: left warm textured ivory cotton paper column (`display: contents` on mobile so `<= 1024px` keeps zero diff) with `Pinyon Script` calligraphy (**Shafaf** & gold **& Ayisha**), subtle bottom-left embossed rose relief (`hero-desktop-emboss-rose.webp`), and crisp `SCROLL DOWN` arrow cue; right sculpted scalloped-ogee archway vista (`hero-desktop-right-arch.webp`) framing the sunlit mosque, centered couple, swaying lanterns, petals, and bottom-right ivory roses.
  - Upgraded the desktop header (`.floating-hud`) to feature the top-left calligraphic `S&A` monogram (`#top`), borderless uppercase section links centered (`THE DATE · SCHEDULE · COUNTDOWN · LOCATION`), clean minimal Sound & Share icon buttons on top-right, and a scroll-triggered frosted ivory backdrop when scrolling below the Hero.
- **Venue Interactive Map (`config.ts`, `LocationFooterSection.tsx`, `LocationFooterSection.css`)**:
  - Updated venue to **Rose Lounge** (`Near Nooradi Bridge, Nooradi, Down Hill, Malappuram, Kerala 676504`) and replaced the reception photograph with a responsive `1:1` gold-framed Google Map embed (`venue-map-frame`).
- **Final Verification (post-final edit)**:
  - `tsc && vite build`: Passed in `991ms`.
  - **13-Viewport Check (`320x568` to `1920x1080`)**: Zero horizontal overflow, `archSpan=true`, `touchCue=false`, mobile touch scratch `3/3` (`360x640`, `390x844`), desktop mouse scratch `3/3` (`1440x900`).
  - **Lighthouse Mobile**: Performance `100`, Accessibility `100`, Best Practices `100`, SEO `100` (`FCP 0.8 s`, `LCP 0.8 s`, `TBT 0 ms`, `CLS 0.001`, `Speed Index 1.6 s`).


## `#the-date` Minimalist Editorial Redesign (`DateScratchSection.tsx`, `DateScratchSection.css`, `global.css`, `App.tsx`, `calendar.ts`)
- **Section Layout & Visuals**:
  - Replaced the sculpted arch frame, scratch cards, green foliage, crescent crest, and dotted dividers in `#the-date` with a flat warm cream canvas (`#FBEBD5` to `#F8E3C8`) and subtle paper-grain overlay (`opacity: 0.25`).
  - Added dual top-anchored hanging brass lanterns with `±2deg 6s ease-in-out infinite` gentle sway and warm flame glow, sized compactly on mobile (`clamp(104px, 17svh, 175px)` at `4%` inset) and extending down on desktop (`38svh` at `15%` inset) without collision on `320x568`.
  - Centered **"The Date"** (`Pinyon Script`, `#2E1608`) and italic *"Save the blessed date in your prayers"* (`Cormorant Garamond`, `#3A1F0D`), followed by the hero date lockup: **SUNDAY** and **JANUARY 2027** bracketed by `1.5px` `#C08A1E` gold rules flanking the giant italic **17** (`Playfair Display Italic`, `#B8861B`–`#E0B04A`–`#A8760F` gradient, overlapping both rule lines on `>= 768px`, and stacking vertically under `768px`).
  - Centered **"10:00 AM – 4:00 PM IST"** (`#2E1608`), dark chocolate **"Add to Calendar"** CTA (`#3A1F0D` bg, `#FBEBD5` text, `>= 48px` tap target, downloads `Asia/Kolkata` `.ics` titled `"Shafaf & Ayisha – Nikkah"`), embossed ivory corner roses (`hero-desktop-emboss-rose.webp`), and GSAP `ScrollTrigger` `150ms` staggered reveal.
- **Flat Active-Underlined Header (`App.tsx`, `global.css`)**:
  - Updated `.floating-hud` to show the intertwined `SA` gold monogram, uppercase `#3A1F0D` nav links with a `2px solid #C08A1E` active underline (`activeNavId`), plain unboxed `#3A1F0D` mute/share icons, and scoped the translucent backdrop strictly to `#countdown` so `#the-date` keeps crisp lantern chains up to `y = 0`.
- **Final Verification (after final edit)**:
  - `tsc && vite build`: Passed in `1.11s`.
  - **13-Viewport Check (`320x568` to `1920x1080`)**: Zero horizontal overflow across all 13 viewports; verified `#the-date` vertical stacking on mobile (`360x640` `numH=118`, `btnH=51`; `390x844` `numH=127`, `btnH=51`) and 3-column horizontal alignment on desktop (`1440x900` `numH=216`, `btnH=61`), plus visual inspection of `320x568`, `390x844`, `1440x900`, and `1920x1080` renders.
  - **Lighthouse Mobile**: Performance `100`, Accessibility `100`, Best Practices `100`, SEO `100` (`FCP 0.8 s`, `LCP 0.8 s`, `TBT 0 ms`, `CLS 0.001`, `Speed Index 1.9 s`).


## `#event-details` Minimalist Zig-Zag Redesign (`TimelineSection.tsx`, `TimelineSection.css`, `index.html`)
- **Fonts & Theme Consistency (`index.html`, `TimelineSection.css`)**:
  - Updated the Google Fonts stylesheet link in `index.html` to include upright `Playfair Display` weight `500` alongside italic weights (`0,500;0,600;1,400;1,500;1,600;1,700`).
  - Removed event cards, gradient pills, medallion icons, glowing timeline rings, mosque-arch flourish divider, and pale script titles; reused the warm `#FBEBD5`/`#F8E3C8` gradient, paper-grain overlay, transparent `App.tsx` header (`SCHEDULE` gold-underlined), and embossed cream rose corners (`hero-desktop-emboss-rose.webp`).
- **Desktop Zig-Zag & Mobile Stack (`TimelineSection.tsx`, `TimelineSection.css`)**:
  - Header block: `"ORDER OF THE DAY"` (`#B8861B`), **`Event Details`** (`Pinyon Script`, `#2E1608`), and `~330px` gold diamond divider above a sharp `2px` `#B8861B` vertical spine dotted with six 4-point SVG stars.
  - Desktop (`>= 768px`): alternating 6-row CSS Grid zig-zag placing odd event names left / times right and even times left / event names right (`Playfair Display` `500` `#1E0F06` names & italic `#9A5F0F` times, `~40px` spine gap), fitting all 6 events + header comfortably on one screen at `1440x900` (`hdrTop=148`, `lastBot=761`, `fitInViewport=true`) and `1920x1080` (`hdrTop=178`, `lastBot=913`, `fitInViewport=true`).
  - Mobile (`< 768px`): left-edge vertical spine (`trackX=27px`), stars on the line, single stacked column to the right (`TIME` italic gold-brown above `EVENT NAME`), subtle top-left/bottom-right roses behind content, and GSAP `1.2s` spine draw + `150ms` staggered 24px slide-in.


## `#location` Minimalist Venue Spread Redesign (`LocationFooterSection.tsx`, `LocationFooterSection.css`, `calendar.ts`)
- **Section Layout & Map Frame (`LocationFooterSection.tsx`, `LocationFooterSection.css`)**:
  - Removed the geometric pattern background, `"JOIN US AT"` / `"Location"` desktop header, translucent card container, divider flourishes, and bottom closing garland/footer strip; replaced with flat `#FBEBD5 -> #F8E3C8` cream + paper-grain texture, bottom-right embossed rose accent, and flat transparent active-underlined `LOCATION` header.
  - Desktop (`>= 900px`): vertically centered 2-column layout (`~42%` square gold-framed Google Maps embed with `3px #C9962B` border + cream inner border on left; right editorial details column with `"CEREMONY & RECEPTION VENUE"`, large single-line **`Rose Lounge`** `#2E1608` script heading, two-line address, `110px` gold rule, italic date + regular time, and horizontal `#3A1F0D` `"Open in Maps"` pill + gold-bordered `"Add to Calendar"` button), fitting completely on one screen (`1440x900` `h=900`, `map=577x577`, `row=true`; `1920x1080` `h=1080`, `map=756x756`, `row=true`).
  - Mobile (`< 900px`): reordered single centered column (`caption -> Rose Lounge -> address -> gold divider -> full-width ~48svh map with top-right "Pan & Zoom" touch-scroll shield -> date/time -> stacked 52px CTAs`) and `.ics` download with `LOCATION:Rose Lounge, Nooradi, Malappuram`.
- **Final Verification (after final edit)**:
  - `tsc && vite build`: Passed in `1.19s`.
  - **13-Viewport Check (`320x568` to `1920x1080`)**: Zero horizontal overflow across all 13 viewports (`sw=320/320`..`1905/1920`), verified `#event-details` (`fit=true` at `390x844`, `1440x900`, `1920x1080`) and `#location` (`fit=true` & single-row CTAs at `1440x900`, `1920x1080`, `op=1` GSAP settle), plus visual inspection of `320x568`, `390x844`, `1440x900`, and `1920x1080` renders.
  - **Lighthouse Mobile**: Performance `100`, Accessibility `100`, Best Practices `100`, SEO `100` (`FCP 0.8 s`, `LCP 0.8 s`, `TBT 0 ms`, `CLS 0.001`, `Speed Index 1.0 s`).


## Burgundy Velvet & Ivory Stationery Full-Site Redesign
- **Continuous Native Vertical Stationery Architecture (`App.tsx`, `global.css`, `index.html`)**:
  - Replaced modal envelope gating, architectural arch, slide pagination, and gold card chrome with a 10-section continuous native vertical flow (`scroll-snap-type: none`, each section `min-height: 100svh`, edge-to-edge) using high-contrast serif typography (`Cormorant Garamond`), `Aref Ruqaa`, and `Amiri` for Arabic sacred text.
  - Added a transparent adaptive overlay header (`S | A` monogram top-left, 3-line menu drawer toggle top-right) automatically adapting color between `#F3ECE4` ivory over burgundy velvet (`cover`, `envelope`, `event-details`, `thank-you`) and `#47111B` burgundy over warm ivory cotton paper (`bismillah`, `invitation`, `the-date`, `countdown`, `location`, `dua`). Menu drawer preserves full section jump links, ambient audio toggle, and share invitation.
- **Separate High-Resolution Assets (`public/assets/*.webp`)**:
  - Generated and processed `velvet-burgundy-fold.webp`, `ivory-paper-fine.webp`, `cover-babys-breath.webp`, `wax-seal-burgundy.webp`, `invitation-hydrangea.webp`, and `bismillah-babys-breath.webp` (`BotanicalSprig.tsx` shared inline SVG sprig).
- **Sections Implemented**:
  - **`CoverSection` (`#cover`)**: Deep burgundy velvet matte backdrop + lower soft velvet fold drape, cascading upper-left baby's breath, `S | A`, `WEDDING INVITATION`, thin divider, and minimal upward chevron `"Tap to Open"` scrolling smoothly to `#envelope` & triggering opening.
  - **`EnvelopeSection` (`#envelope`)**: Layered 3D ivory cotton-paper envelope (`rotateX` top flap, extracted `S | A` + sprig card, pocket folds, burgundy wax seal), `"Opening..."` label + hairline fill bar, and optional auto-scroll to `#bismillah` when initiated by click/tap.
  - **`BismillahSection` (`#bismillah`)**: Ivory paper, `Aref Ruqaa` calligraphic `بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ`, italic translation, thin divider, and blurred bottom corner baby's breath.
  - **`HeroSection` (`#invitation`)**: Arch removed; `YOU ARE WARMLY INVITED / TO THE WEDDING OF`, `SHAFAF & AYISHA`, `17 Jan 2027 · 10:00 AM IST` / `Rose Lounge, Malappuram`, blurred bottom-left baby's breath, and bottom-right burgundy hydrangea cluster.
  - **Functional Sections (`#the-date`, `#event-details`, `#countdown`, `#location`)**: Harmonized in burgundy velvet (`#event-details`) and ivory paper (`#the-date`, `#countdown`, `#location`), preserving `.ics` calendar export, live countdown timer (`2027-01-17T10:00:00+05:30`), alternating 6-event schedule, and interactive `Rose Lounge` Google Map with mobile touch-scroll shield.
  - **`DuaSection` (`#dua`) & `ThankYouSection` (`#thank-you`)**: Authentic `Amiri` Nikah prayer + italic English translation + burgundy sprig, followed by deep burgundy velvet draped folds, centered `S | A`, italic `"Thank You"`, message, and ivory sprig.
- **Final Verification (after final edit)**:
  - `npx tsc --noEmit` & `npm run build`: Passed (`1.80s`).
  - **Lighthouse Mobile**: Performance `96`, Accessibility `100`, Best Practices `100`, SEO `100` (`FCP 1.8 s`, `LCP 1.8 s`, `TBT 170 ms`, `CLS 0.001`, `Speed Index 2.8 s`).
  - **6-Viewport / 10-Section Verification (`320x568` to `1920x1080`)**: Zero horizontal overflow (`overflow=false`), `snap=none`, automatic header contrast transitions verified (`hdrCover=true`, `hdrBismillah=true`, `hdrTimeline=true`, `hdrThankYou=true`), and visual inspection confirmed on mobile (`320x568`, `390x844`) and desktop (`1440x900`).
