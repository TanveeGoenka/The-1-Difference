# Front end: how it's built

A static site: plain HTML, one CSS file and one JavaScript file. No framework, no build step, no package manager and no requests to outside services. Everything the site needs, including the fonts, is in `docs/`.

## Folder layout

```
docs/                     The website. GitHub Pages can serve this folder directly.
  index.html              Home page
  clinicians.html         For clinicians, with an enquiry form
  privacy.html            Privacy policy
  terms.html              Terms (placeholder until the final text arrives)
  thanks.html             Shown after either form is sent
  404.html                Page not found
  .nojekyll               Tells GitHub Pages to serve files as they are
  assets/
    css/site.css          All styles
    js/main.js            All behaviour
    fonts/                Self-hosted fonts (woff2) and fonts.css
    opt/                  Optimised images (WebP, with a PNG fallback for the logo mark)
```

Each page is a complete HTML file with the same header and footer. A change to the header, footer or navigation has to be made in all six pages.

## CSS (`assets/css/site.css`)

One file, in this order:

1. **Brand tokens:** colours, fonts, spacing, radii and easing as CSS custom properties on `:root`. Change a brand colour here and it updates everywhere.
2. **Base:** reset, type scale, links, the `.wrap` page container, focus styles.
3. **Components:** buttons, header and navigation.
4. **Home page sections, top to bottom:** hero carousel, scroll reveals, trust strip, life with Type 1, how it works (phone mockup, Blu chat), our story, evidence, stay in touch (sign-up form), footer.
5. **Sub pages:** page hero, prose layout for the privacy policy and terms, clinician form card.
6. **Responsive:** tablet (≤ 960px), stacked hero (≤ 900px), phone (≤ 640px) and a "phone polish" block with a smaller type scale.
7. **Reduced motion:** if the visitor's device asks for reduced motion, every animation stops and all content is shown.

Brand fonts: Sora (headings), Inter (body), Comfortaa (accents). Noto Sans Devanagari, Tamil and Kannada show the language names. They are loaded from `assets/fonts/fonts.css`.

## JavaScript (`assets/js/main.js`)

One file wrapped in a single function, with no dependencies. Each block only runs if its section is on the page:

| Block | What it does |
|---|---|
| Header | Transparent over the hero, solid once you scroll, hides when scrolling down and returns when scrolling up |
| Mobile menu | Opens and closes the menu, closes on Escape and on link tap |
| Scroll reveals | Fades sections in as they enter the screen (`data-reveal`) |
| Hero carousel | Five full-screen photos. Each progress bar's animation moves to the next slide. Pause button, swipe, arrow keys; pauses when off screen or in a background tab; later slides load only when needed |
| Life with Type 1 | Moments light up as the connector line draws |
| How it works | Looping phone demo of logging a meal |
| Meet Blu | Questions appear while Blu listens, thinks and has an idea |
| Founder photo | Shows a fallback if the photo fails to load |
| Evidence | The path fills as you scroll and each stop lights up |
| Buttons | Small ink ripple on press |
| Forms | Friendly validation for the sign-up and clinician forms (see below) |
| Footer | Gentle parallax on the heart artwork |
| Navigation | Marks the current page in the menu |

## Forms (to do before launch)

The sign-up form (home page) and the enquiry form (clinicians page) are not connected to anything yet. After checking the email address and the consent box, both go straight to `thanks.html` and send no data anywhere. When an email provider is chosen, replace the marked lines at the end of the "Forms" block in `main.js` with the provider's API call.

## Images

All photos are WebP. Hero images come in 768, 1280 and 1920px widths and the browser picks the right one through `srcset`. Images below the fold use `loading="lazy"`, and every image has a set width and height so nothing jumps while loading.

## Accessibility

- Skip link to the main content, visible focus rings on every interactive element, full keyboard navigation.
- Text meets WCAG AA contrast, including on the dark sections.
- Motion respects the reduced-motion setting.

## Running it locally

```
python -m http.server 5173 --directory docs
```

Then open http://localhost:5173. Opening the HTML files directly also works.

## Publishing on GitHub Pages

Settings → Pages → Deploy from a branch → `main`, folder `/docs`.
