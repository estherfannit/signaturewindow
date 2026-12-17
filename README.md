# Signature Window & Door: website design concept (Dec 22 deliverable)

A clickable concept for the redesign, built from the Dec 15 recap and Danny's 12/15 email.
Open `index.html` (homepage) and `fiberglass-windows.html` (interior service page, the top-priority page) in a browser.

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

**Fiberglass Windows** (`fiberglass-windows.html`)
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

## Placeholders to swap before Tuesday
- **Imagery:** the gradient panels are labeled with the shot they stand in for (team photo, Marvin library PNW shot, and so on). Replace them with Signature's own photos and video first, then the Marvin library, avoiding palm trees and desert.
- **Phone number:** `(206) 000-0000` is a placeholder. Use the tracked number.
- **Reviews:** sample copy, marked as such. Pull real reviews from the review hub.
- **Promotion:** placeholder. Pull this month's from the specials doc.
- **Logo:** the "S" mark is a stand-in for Signature's real logo.
- **Links:** service links are `#`. In the build every page keeps its existing URL.

## Production notes
- **Booking:** Elementor multi-step form → booking tool → MarketSharp lead with the appointment time. The old calendar is gone, so this needs the new tool.
- **Chat:** tawk.to trained on services and FAQs. It doesn't quote prices and declines repair, commercial and new-construction requests.
- **Financing:** always "available through Service Finance", never in-house.
- **SEO:** keep URLs, titles, meta, headings, alt text and schema; map every URL before the build; set up conversion tracking before launch.
