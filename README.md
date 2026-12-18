# Signature Window & Door: website design concept, v2.5

A clickable concept for the redesign. Open `index.html` (homepage) and `windows/fiberglass/index.html` (Fiberglass Windows, the top-priority page) in a browser. The fiberglass page sits at the same path as the live URL, `/windows/fiberglass/`.

v2 follows the three sites Danny sent on 12/15 for the premium feel he wants: [Coates Design](https://coatesdesign.com/), [Needham Construction](https://www.needhamconstruction.net/) and [RW Anderson Homes](https://rwandersonhomes.com/).

## v2.5: stacked sections, 3-photo dolly, SEO and speed pass

- **Stacked scrolling:** each section stays pinned while the next slides up over it, and the one underneath darkens slightly as it's covered. Tall sections scroll all the way through before they pin, so no content is skipped. Visitors with "reduce motion" on get a normal scroll. On the homepage the stack ends at the photo section: from "Replacement Windows for Seattle Area Homes" down, the page scrolls normally (the section carries `data-stack-end`). The fiberglass page still stacks all the way down.
  - **For the Elementor build:** set each section (container) to Motion Effects → Sticky: Top, offset 0, and give the containers a rising z-index. The darkening is optional (a small HTML widget script, `stack` block at the top of `assets/js/main.js`).
- **Dolly gallery:** now three photos (waterfront slider, arched window, installer with Infinity window).
- **Special-offer bar:** removed from both pages.
- **Speed:**
  - Fonts are self-hosted (no Google Fonts request).
  - Photos are WebP with a smaller 800px version for phones.
  - The pages load a minified stylesheet, `assets/css/styles.min.css`. **Regenerate it after editing `styles.css`.**
  - Background videos start only after the page has loaded and pause off screen. Phones get a lighter 540p file.
  - `vercel.json` sets cache headers.
- **SEO and best practice:**
  - Canonical URLs point to the live pages.
  - The live site's schema is carried over: Organization on both pages, plus Breadcrumb and FAQ on the fiberglass page.
  - Open Graph and Twitter tags, the live favicons, one H1 per page, and alt text on every image.
  - A "skip to content" link and visible keyboard focus.
- **Lighthouse** (performance / accessibility / best practices / SEO):

  | Page | Phone | Desktop |
  |---|---|---|
  | Homepage | 94 / 100 / 100 / 66 | 100 / 100 / 100 / 66 |
  | Fiberglass | 93 / 100 / 100 / 66 | 99 / 100 / 100 / 66 |

  SEO is 66 only because the concept is marked `noindex` so search engines don't index a preview. It scores 100 with that line removed. **Remove the `robots noindex` meta tag at launch.**

## v2.4: dolly gallery, accordion menu

- **Photo section (under "Discover The Signature Difference"):** now a dolly gallery, modeled on React Bits' Dolly Gallery. The section pins while you scroll, and six job photos fly toward you out of the depth, alternating left and right, with the Robert Horn review in the middle. An orange bar shows progress. On phones the review sits at the top and the photos fly through below it. People with "reduce motion" turned on see a plain grid instead.
  - **For the Elementor build:** the React Bits component needs React, GSAP and Tailwind, which Elementor doesn't run. This concept rebuilds the effect in about 40 lines of plain JavaScript and CSS (`assets/js/main.js`, `.dolly` in `assets/css/styles.css`). That goes into an HTML widget with no plugin.
- **Hero:** the line next to "Signature Window & Door Replacement" is the button orange, and the headline is a size smaller.
- **Menu:** each heading (Windows, Doors, About, Case Studies, Brand, Gallery) opens its links, one at a time. The menu closes with the X, the Escape key, or a click on the photo or any empty space. The special-offer bar no longer shows over the open menu.

## v2.3: live-site hero layout, gradient on every black section

- **Hero:** set up as on the live site. "Signature Window & Door Replacement" is a small line above the large "Providing dedicated service to the Greater Seattle Area since 1999". The two hero buttons are gone because the header already has the phone number and Schedule button.
- **H1 kept for SEO:** the live homepage's H1, "Professional Window & Door Replacement in Seattle for Homeowners", is still the page's H1. It is the small line at the top of the "What To Expect" section.
- **Gradient:** every black section uses the doors-section gradient, a soft brand-blue glow on one side and the landing-page amber on the other. Where two black sections meet, the gradient continues across them without a seam.
- **Spacing:** the empty light band under the window tiles is gone. The tiles now run straight into the black "Fiberglass vs. Vinyl" section.

## v2.2: black base, quiet brand accents, gradient door carousel

- **Black base:** dark sections are near-black again, as in v2. Signature's blue, the landing-page amber and white show up only as accents: hairlines, labels, stars, buttons and soft color glows.
- **Hero font:** Inter Tight Bold, a straight, tightly spaced sans-serif. It is also used for the phone number and the video band.
- **Entry and Patio Doors:** a gradient carousel. The section has a soft blue glow at top left and an amber glow at bottom right. The cards carry a blue-to-amber tint, the card in the center is enlarged with a blue-to-amber underline, and the cards fade out at both edges. The arrows move one card at a time; swiping works too. Build it with the Elementor Pro Carousel widget, setting "center slide" and "fade edges" with CSS, no plugin.

## v2.1: brand colors, statement hero, the brief's checklist

- **Hero:** the live site's hero copy, "Signature Window & Door Replacement / Providing dedicated service to the Greater Seattle Area since 1999", with the headline set large in Playfair Display.
- **Brand colors kept:** the logo keeps its blue window mosaic on dark backgrounds; brand blue and the logo's sky blue are used as accents (v2.2 moved the base back to black). The accent is the amber orange from the landing page.
- **Fix:** the staggered photos under "Discover The Signature Difference" didn't appear on a real visit. They do now.

| What the brief asks for | Where it is |
|---|---|
| A full redesign, not a refresh | New layout on both pages |
| Layered pages, motion on scroll, video in the hero and key pages | Staggered photos with parallax and scroll reveals; video hero on the homepage; a video band and "Watch our story" film on the fiberglass page |
| Accent colors, starting from the landing-page orange, while keeping the brand colors | A black base with brand blue and sky blue from the logo and live site as accents, with the landing page's amber on every button, star and key number |
| Full-width layouts with deliberate spacing | Edge-to-edge panels and tiles, with one gutter throughout |
| A custom, premium look | Serif statement headlines, editorial photo layouts, real job photos |
| Carry the review hub look across the site | The hub's layout: thin numbers over hairlines, and its 8 ratings (Google, Angi, BBB, Yelp, Facebook, Consumers' Checkbook, Nextdoor) on both pages |
| Clear, repeated ways to book, call and chat | Header button and phone; a Call / Schedule / Chat band (twice on the homepage, once on the fiberglass page); the form; a chat button and panel; a Call / Schedule bar on phones; office hours shown next to the phone number |
| Fiberglass leads every comparison and the homepage | Fiberglass is the first and largest tile, with an "Infinity from Marvin®" flag; a new homepage band, "Fiberglass vs. Vinyl Windows in Seattle", uses the live fiberglass page's copy |

## What we took from the references

| Reference | What it does | Where it shows up here |
|---|---|---|
| All three | Dark, quiet palette; photography does the talking | Black base with warm stone sections; blue and amber as quiet accents |
| All three | Full-bleed hero with a small caption, logo and menu icon only | Full-screen footage from Signature's film; headline sits bottom-left |
| Coates, RW | Light, airy sans-serif with small, letter-spaced uppercase labels | Jost (light) for headings and body, small tracked labels throughout |
| Coates | Staggered, overlapping photos with lots of empty space and short captions | The photo section under "Discover The Signature Difference" |
| RW | 50/50 image-and-text panels with no gutters | Special Offers, the consultation form, most of the fiberglass page |
| RW | A project carousel with captions on the images and a progress bar | The doors carousel |
| Needham | Bold statement on the left, copy on the right; an owner quote over a team photo | "What To Expect", and the Brent & Danny section |
| All three | Centered logo in the footer with small link columns | Footer |
| RW, Coates | Full-screen menu | Menu icon opens a full-screen menu that keeps the live site's menu items |

Kept for conversion, which the references don't need: the phone number and "Schedule a Consultation" button in the header, the December special bar, the chat button and a Call / Schedule bar on phones.

## Copy
All copy is the current site's copy, unchanged: the homepage, the Fiberglass Windows page, the menu and footer, the 8 Google reviews shown on the live homepage, and the owners line from the About page. The only new words are small photo captions and section labels (for example "Windows", "Installation", "Shoreline, WA").

## Images
- **Google Drive library:** job photos (installs, crews, trucks, doors, black-frame fiberglass, waterfront sliders, craftsman homes) plus one Marvin interior. Files prefixed `d-` in `assets/img/`.
- **signaturewindow.com:** logo, the Shoreline before-and-after pairs, the consultation photo, two door photos and the Infinity banner.
- **Signature's brand film:** the hero background loop, the owners still and the full film in the "Watch our story" pop-up (`assets/video/`).

## Visual system (Elementor Global Colors / Fonts)

| Token | Hex | Use |
|---|---|---|
| Night | `#0b0c0e` | Footer, deepest panels, announcement bar |
| Black | `#131518` | Main dark sections |
| Brand Blue | `#2b4b80` | Soft glows (doors carousel, call-to-action band), card tints |
| Sky Blue | `#5cc0e8` (details), `#0a9bc7` (bar) | Labels on black, hairlines (logo and live site) |
| Stone | `#f5f2ec` | Light sections |
| Accent (landing-page amber) | `#ad6200` buttons, `#efa14a` on black | Buttons, stars, key numbers. The landing page's amber is `#b56a00`; it's deepened slightly so white button text passes AA contrast |
| Text on light | `#1d2322` | Body copy |

Fonts: **Inter Tight Bold** (hero headlines, video band and phone number), **Jost** (headings and body) and **Cormorant Garamond Italic** (quotes and reviews), all from Google Fonts. Logo on dark backgrounds: `assets/img/logo-light.png` (white script, blue mosaic kept).

## Motion (all native Elementor Pro, no custom plugins)
Background video (section background video), sticky header that turns solid (header scroll effect), full-screen menu (Popup), reveals and image "unveil" on scroll (Entrance Animations or Motion Effects), gentle parallax (Motion Effects), door carousel (Carousel widget), before-and-after slider (small HTML widget), film pop-up (Video lightbox).

## To confirm before Tuesday
- **Warranty wording differs across the live site.** The homepage says "Lifetime Product Warranty", the reviews page says "Limited Lifetime Product Warranty", and the fiberglass page says "lifetime warranty on installation". The concept uses each page's own wording; Brent should pick one.
- The phone number is the live one. Swap in the tracked number at build.
- Booking calendar, MarketSharp and tawk.to are not wired up. The form, chat button and chat panel show the layout only.
- The review-hub ratings come from the live /testimonials/ page (as of October 2026). Update them at build.
