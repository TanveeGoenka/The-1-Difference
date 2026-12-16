# HTML and CSS website build plan

Plan for turning Figma "Website Design v2" into a live, animated HTML and CSS site. Nothing here starts until the v2 images are approved.

## 1. Principles

- **Calm motion, not busy motion.** Everything moves like water: slow drift, soft ripples, gentle reveals. Nothing bounces, flashes or demands attention.
- **The ripple is the idea.** The logo's open circle (Type 1) and "one difference changes everything" become the signature motion: rings that spread outward from a point.
- **Copy stays fixed, the world moves around it.** Text is always readable and never animates while someone is trying to read it.
- **Self contained.** Plain HTML, CSS and a small amount of vanilla JavaScript. No external CDNs: fonts, images and scripts are all in the project.
- **Reduced motion is a first class version.** With `prefers-reduced-motion`, every looping animation stops and reveals become simple fades.

## 2. Pages

| File | Page |
|---|---|
| `index.html` | Homepage (all 8 sections) |
| `clinicians.html` | For clinicians and hospitals, with enquiry form |
| `thanks.html` | Sign up confirmed |
| `privacy.html` | Privacy policy (placeholder text until legal delivers) |
| `terms.html` | Terms (placeholder text until legal delivers) |
| `404.html` | Not found |

## 3. Project structure

```
docs/
  index.html, clinicians.html, thanks.html, privacy.html, terms.html, 404.html
  assets/
    css/   tokens.css (colours, type, spacing, motion), base.css, components.css, sections.css, motion.css
    js/    carousel.js, reveal.js, ripple.js, form.js
    img/   hero 1 to 4, life, blu, founder (AVIF, WebP and JPG at 1x and 2x)
    svg/   logo, petal, ripple rings, wave lines, icons (inline sprite)
    fonts/ Sora, Inter, Comfortaa, Noto Sans Devanagari, Tamil, Kannada (woff2, subset)
```

## 4. Design tokens (from the brand guidelines)

- **Colour:** Deep Navy #132538, Deep Teal #005A74, Teal Blue #0984A1, Bright Teal #09A4B7, Light Aqua #A7E0DF, page #F6FBFC, tint #E8F6F6.
- **Type:** Sora for headlines and body, Inter for interface and small text, Comfortaa only for the quote and numerals, Noto Sans for each Indian script (with `lang="hi"`, `lang="ta"` and `lang="kn"` on those words).
- **Shapes:** the "leaf" radius (two large corners, two small) for images and icon chips, circles for the founder and the stops, and no rectangles with even corners anywhere.
- **Motion:**
  - Easing: `cubic-bezier(0.22, 1, 0.36, 1)` for reveals and a gentle sine for loops.
  - Durations: 200 ms for hover, 600 to 900 ms for reveals, 1.2 s for slide crossfades, and 6 to 20 s for ambient loops.

## 5. Motion, section by section

| Section | Motion |
|---|---|
| **Intro (first visit only)** | The three heart petals drift in and settle into the logo, and the open circle draws itself (about 1.2 s). It's skipped on later visits in the same session. |
| **Hero carousel** | Five photos in this order: gully cricket, office, mother and daughter dancing, Marine Drive jog, then morning chai, which always stays last. They crossfade (1.2 s) with a slow zoom out (scale 1.08 to 1 over 6 s). Progress bars fill in time. The carousel pauses on hover and focus, supports swipe on mobile and arrow keys, and has screen reader labels. The headline rises in word by word. The wave edge drifts slowly sideways and the petals float. |
| **Trust strip** | The four items fade up one after another as they enter view. |
| **Life with Type 1** | The leaf image is revealed by an expanding clip path, and the ripple rings pulse softly behind it. The dotted connector draws itself down the three moments as you scroll, and each icon node lights up when the line reaches it. In the closing statement, the teal phrase fills in like a highlighter sweep. |
| **How it works** | The phone floats gently. Its screen plays a short loop: Snap it is tapped, a carb estimate card slides up, then a quick pick is added. Features fade up in sequence. Blu's chat bubbles appear one at a time with a typing indicator. |
| **Our story** | The circular photo frame draws its aqua ring, the open circle from the logo sends out one slow ripple, and the quote's left line draws downward. |
| **Evidence** | The wave path fills with teal as you scroll, and each numbered stop turns navy when the line reaches it. |
| **Stay in touch** | The wave lines drift and the petals float. The button sends a small ripple out from the point that's clicked. The email field gets a soft glow on focus. The consent box must be ticked before submitting, with a friendly inline message if it isn't. |
| **Footer** | The navy heart artwork moves slightly slower than the page as you scroll (subtle parallax). |

Only `transform`, `opacity`, `clip-path` and SVG `stroke-dashoffset` are animated, so motion stays smooth. Scroll triggers use IntersectionObserver.

## 6. New motion graphics to produce

1. **Ripple rings:** an SVG built from the logo's circle, used behind the hero copy, the phone, the founder photo and the sign up area.
2. **Petals:** single petals from the heart mark, floating at three sizes and depths.
3. **Wave lines:** the three flowing lines from the guidelines footer, used as section dividers that draw on and drift.
4. **App screen loop:** a coded demo of the logging flow inside the phone, with no video file.
5. **Glow orbs:** soft aqua light behind key moments, kept very subtle.

## 6b. Blu, the AI companion character

- **Source:** 32 poses cut from the supplied character sheet, in `docs/assets/blu/` and in the Figma "Blu character library".
- **Where Blu appears:**
  - Life with Type 1: the moment markers (with a plate, thinking, skipping).
  - How it works: Blu greeting next to the chat, and as Blu's avatar in the chat tag.
  - Evidence: Blu with a chart.
  - Stay in touch: Blu hugging a heart, on a light disc.
  - Sub pages: celebrating on the confirmation page, searching on the 404 page.
- **Blu motion:**
  - A gentle idle bob (4 s loop).
  - In the chat demo, the poses swap like states: listening while a question appears, thinking for a moment, then the idea pose.
  - A small hop when a section enters view.
  - Each swap is a quick crossfade, so it reads like the character changing mood, not a slideshow.
- **Limit:** the sheet is low resolution (each pose is about 80 px). Keep Blu at 160 px or smaller until high resolution PNG or SVG files arrive. With vector files, Blu could also blink and wave in code.
- **Copy doc note:** the copy doc says to show Blu "inside the app" once the avatar is ready. The current design keeps the terrace photo with Blu beside it. A version with a phone screen showing a Blu chat can be added if preferred.

## 7. Responsive

Built at 390, 768, 1024 and 1440 pixels wide.

- **Mobile hero:** full screen, with the photo positioned so the person stays visible above the text.
- **Mobile layout:** sections stack, and the moments and evidence stops become vertical paths.
- **Mobile motion:** loops are lighter, with fewer petals and no parallax.

## 8. Accessibility and performance

- WCAG AA contrast, including the footer disclaimer and text over photos. The navy gradient overlay guarantees contrast for hero text.
- Visible focus states, labelled form fields, alt text for every photo, and a pause button on the carousel.
- **Image weight:** hero images under 250 KB each as AVIF, with responsive `srcset` and lazy loading below the fold.
- **Targets:** Largest Contentful Paint under 2.5 s on 4G, and Lighthouse scores of 90 or more for Performance and Accessibility.

## 9. Content rules carried into code

- Homepage copy is used exactly as in copy doc v10, except Our story, which is now one paragraph as requested.
- Conditional items carry a `data-condition` attribute and a build switch hides them until each condition is cleared:
  - trust strip items 1 and 2
  - the Shaped by clinicians stop
  - the pilot study stop
- No hospital names, no outcome numbers, and none of the words on the copy doc's avoid list.

## 10. Phases and approvals

1. **Image approval:** the v2 image set and hero carousel. **Done, approved 7 Dec 2026.**
2. **Mobile v2 in Figma**, with Blu placed. **Done.** Next is a motion storyboard (key frames for the hero, the ripple and the evidence path).
3. **Static build** of all six pages, matching Figma. **Done 13 Dec 2026, in `docs/` (renamed from `site/` on 16 Dec 2026).**
4. **Motion pass**, built from the spec in section 5. **Done, built alongside the static pages.** Still open: fonts are loaded from Google Fonts rather than self-hosted, and the forms aren't connected to an email provider yet.
5. **QA:** Chrome, Safari, Firefox and Edge, on a real Android phone and iPhone, plus Lighthouse, an accessibility check and a reduced motion check.
6. **Handoff:** a zipped site folder and a short readme, plus deployment once hosting is chosen.

## 11. Decisions needed from Swetha or the team

- Hosting and domain (Netlify or Vercel are simplest for a static site).
- The email list provider the sign up form connects to (for example Brevo or Mailchimp), and where clinician enquiries are sent.
- Whether to add privacy friendly analytics (for example Plausible).
- Swetha's photo file and her final quote.
