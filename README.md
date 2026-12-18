# Signature Window & Door: website design concept, v2

A clickable concept for the redesign. Open `index.html` (homepage) and `windows/fiberglass/index.html` (Fiberglass Windows, the top-priority page) in a browser. The fiberglass page sits at the same path as the live URL, `/windows/fiberglass/`.

v2 follows the three sites Danny sent on 12/15 for the premium feel he wants: [Coates Design](https://coatesdesign.com/), [Needham Construction](https://www.needhamconstruction.net/) and [RW Anderson Homes](https://rwandersonhomes.com/).

## What we took from the references

| Reference | What it does | Where it shows up here |
|---|---|---|
| All three | Dark, quiet palette (charcoal, near-black, forest green); photography does the talking | Evergreen-charcoal base with warm stone sections; orange only as a small accent |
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
| Night | `#121716` | Footer, deepest panels |
| Evergreen Charcoal | `#1a201f` | Main dark sections |
| Stone | `#f5f2ec` | Light sections |
| Accent (landing-page orange) | `#d4762f` | Buttons, labels, small details |
| Text on light | `#1d2322` | Body copy |

Fonts: **Jost** (headings and body, Google Fonts) and **Cormorant Garamond Italic** (quotes and reviews).

## Motion (all native Elementor Pro, no custom plugins)
Background video (section background video), sticky header that turns solid (header scroll effect), full-screen menu (Popup), reveals and image "unveil" on scroll (Entrance Animations or Motion Effects), gentle parallax (Motion Effects), door carousel (Carousel widget), before-and-after slider (small HTML widget), film pop-up (Video lightbox).

## To confirm before Tuesday
- **Warranty wording differs across the live site.** The homepage says "Lifetime Product Warranty", the reviews page says "Limited Lifetime Product Warranty", and the fiberglass page says "lifetime warranty on installation". The concept uses each page's own wording; Brent should pick one.
- The phone number is the live one. Swap in the tracked number at build.
- Booking calendar, MarketSharp and tawk.to are not wired up. The form and chat button show the layout only.
