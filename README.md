# Signature Window & Door: website design concept (Dec 22 deliverable)

A clickable concept for the redesign, built from the Dec 15 recap and Danny's 12/15 email.
Open `index.html` (homepage) and `windows/fiberglass/index.html` (interior service page, the top-priority page) in a browser. The fiberglass page sits at the same path as the live URL, `/windows/fiberglass/`.

## What's in the concept

**Homepage** (`index.html`)
1. Top bar with the monthly special and a live office-hours status. During Mon–Fri 8–5 it says the team is in; after hours it steers visitors to online booking.
2. Full-bleed hero built for background video (Signature's new homepage film), with headline animation and a "Meet Brent & Danny" video card.
3. Trust strip: since 1999, lifetime warranty (product + install), same-day quote, Infinity by Marvin.
4. Family section: layered photos, owner sign-off. This answers Danny's ask for a more family-oriented, personal feel.
5. Fiberglass feature (dark, layered): fiberglass leads the homepage.
6. Services as an editorial grid, with whole-house replacement first.
7. A four-step process ("calm, clear and never pushy").
8. Before-and-after projects in a horizontal scroller.
9. Reviews styled after the custom review hub.
10. A three-step booking widget: pick the project, a day and a three-hour arrival window, then contact details.
11. Monthly promotion band, service-area map, FAQ (which also feeds the chatbot) and footer CTA.
12. Floating chat (stand-in for tawk.to) and a sticky Call / Book bar on mobile.

**Fiberglass Windows** (`windows/fiberglass/index.html`)
- Video-ready hero, sticky jump navigation.
- A callout for the vinyl searcher: it validates the vinyl search, then makes the case for fiberglass.
- Three feature rows (weather, slim frames, full-frame installation).
- A fiberglass vs. vinyl vs. wood comparison table, with fiberglass highlighted first.
- Window styles (hopper is included to protect that ranking), a lifetime-warranty seal framed as peace of mind, FAQ and a booking CTA.

## Visual system (maps to Elementor Global Colors / Fonts)

| Token | Hex | Use |
|---|---|---|
| Primary Dark | `#0b1a2e` | Dark sections, footer |
| Primary (brand blue) | `#13305a` | Headlines, booking section |
| Accent (landing-page orange) | `#e8752a` | CTAs, italic highlights, markers |
| Fir (PNW green) | `#2e4a3f` | Warranty band, used sparingly |
| Warm stone | `#faf7f2` / `#f3ede3` | Backgrounds in place of stark white |
| Text | `#16202c` | Body copy |

Type: **Fraunces** for display (an editorial serif, for the premium, custom feel Danny's references share) and **Manrope** for body. Both are Google Fonts and available in Elementor.

Using warm stone, orange and fir alongside the brand blue keeps Signature visually distinct from Infinity Replacement's blue-and-white.

## Motion (all native Elementor Pro, no custom plugins)
- Scroll reveals → Entrance Animations
- Parallax on layered images → Motion Effects (vertical scroll)
- Image "unmask" on scroll → Motion Effects or a CSS class
- Sticky header that turns solid → Sticky header + scroll effect
- Number counter → Counter widget
- Logo marquee and spinning badge → a small CSS snippet in Site Settings → Custom CSS
- Background video in the hero → Section background video

## Real content now in the concept (pulled from signaturewindow.com)
- **Logo:** Signature's logo, shown white over dark sections and in full color on the light header.
- **Hero video:** a 22-second muted loop cut from Signature's own brand film (van, truck, in-home consult, cutting station, Infinity sticker, installs). "Meet Brent & Danny" opens the full 2-minute film. Both are in `assets/video/`.
- **Photos:** Signature's own consultation and installer shots, the Shoreline case study's before-and-after pairs, and gallery images from the Marvin library.
- **Phone:** (253) 887-7792, the number on the live site. Swap in the tracked number at build.
- **Reviews:** short excerpts of real reviews from the review hub, with reviewer names and sources as published there.
- **Stats:** 4.9 stars, 620+ reviews, A+ BBB since 2000, office in Kent, WA.
- **Promotion:** the December special, up to 20% off the entire order, minimum 2 windows or 1 door.
- **Warranty wording:** matches the live site: a *Limited* Lifetime Product Warranty and a Lifetime Installation Warranty. The recap says "lifetime warranty on both"; please confirm the exact wording with Brent before launch.
- **SEO:** both pages use the live titles and meta descriptions.
- **Links:** nav, service, service-area and footer links point to the live URLs.

## Still to swap or confirm
- The team headshots and other Drive library photos aren't used yet. They'd suit the About page.
- The garage fire door card uses a door-installer photo. Swap in a real fire-door shot if Signature has one.
- A few in-copy links (vinyl comparison, blog) are still `#` because the live URL wasn't confirmed.
- The booking widget and chat are front-end mockups (see production notes).

## Production notes
- **Booking:** Elementor multi-step form → booking tool → MarketSharp lead with the appointment time. The old calendar is gone, so this needs the new tool.
- **Chat:** tawk.to trained on services and FAQs. It doesn't quote prices and declines repair, commercial and new-construction requests.
- **Financing:** always "available through Service Finance", never in-house.
- **SEO:** keep URLs, titles, meta, headings, alt text and schema; map every URL before the build; set up conversion tracking before launch.
