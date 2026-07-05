# Friends Event Management — Production Readiness Report

This documents every change made to take the site from "working on localhost" to
"ready to deploy," why each change was made, and what you (or whoever deploys it)
should still check by hand before going live. Nothing in your original design,
content, WhatsApp flow, gallery, or branding was removed — every change below is
additive or a like-for-like swap.

---

## 1. What was already good (kept as-is)

Before changing anything, here's what the original build already had right —
worth knowing so you understand why this report is shorter than a from-scratch
rebuild would need:

- Mobile-responsive CSS with real breakpoints (480px / 768px / 1024px), not just
  a viewport meta tag.
- `robots.txt` and `sitemap.xml` already present and correct.
- LocalBusiness (`EventPlanningService`) schema with real NAP (name/address/phone)
  data already on the homepage.
- Open Graph tags, canonical URLs, meta descriptions on every page.
- `loading="lazy"` already used correctly on below-the-fold images.
- A genuine WhatsApp-based lead flow (floating button, booking form, package
  CTAs) — this is good, real conversion infrastructure, not a stub.
- `prefers-reduced-motion` already respected in CSS.
- Real compressed photos with a sensible `thumbs/` folder for grid views.

## 2. Security headers & CSP (`vercel.json`)

**Before:** no security headers at all beyond Vercel's defaults; caching rules
only.

**After**, every response now gets:
- `Content-Security-Policy` — restricts scripts/styles/frames to your own
  domain, the Font Awesome CDN, and Google Maps/wa.me where the site actually
  uses them. Blocks arbitrary third-party script injection.
- `X-Content-Type-Options: nosniff` — stops browsers from guessing a file's
  type in a way attackers can abuse.
- `X-Frame-Options: SAMEORIGIN` — stops the site being embedded in someone
  else's `<iframe>` for clickjacking.
- `Referrer-Policy: strict-origin-when-cross-origin` — don't leak your full
  URL paths to third-party sites people click out to.
- `Permissions-Policy` — explicitly turns off camera/mic/geolocation/USB APIs
  the site never uses.
- `Strict-Transport-Security` — forces HTTPS for a year, including subdomains.
- Cache-Control split by asset type: images cached for a year (their filenames
  don't change), CSS/JS for a day with revalidation, HTML for zero (so content
  edits go live immediately on redeploy).

**Note on the CSP:** it currently includes `'unsafe-inline'` for scripts and
styles because the existing code uses inline `onclick="..."` handlers (e.g.
`toggleMenu()`, `sendForm()`) and an inline `onload` swap for the Font Awesome
stylesheet. This was a deliberate choice to *not* rewrite your working
JavaScript wiring into addEventListener-only code, which risked breaking
something for a cosmetic tightening. If you later want a stricter
`script-src` (no `unsafe-inline`), the ~10 `onclick=` attributes across the
site would need to move into `main.js` with `addEventListener` — a
worthwhile future cleanup, not required for launch.

## 3. XSS / input handling review

- No user input is ever written into the page with `innerHTML` — the booking
  form's values go straight into a WhatsApp message via
  `encodeURIComponent()`, which is a safe context (URL text), not a DOM
  injection point. Confirmed no XSS vector here.
- Added `maxlength` on the name/phone/message fields (HTML) plus a matching
  `.slice()` cap in `main.js` (defense-in-depth) so no one can paste a huge
  block of text into a `wa.me` URL and break/degrade it.
- The one `.innerHTML` use in `main.js` (`reviewTrack.innerHTML +=
  reviewTrack.innerHTML`) only duplicates the site's own static testimonial
  markup for the auto-scroll effect — it never touches user input, so it's
  not a risk.
- This is a static site with no backend/database, so SQL injection, server-side
  auth, and session handling don't apply here.

## 4. Accessibility (WCAG-oriented)

- **Skip link** added to every page (`मुख्य मजकुराकडे जा`) so keyboard/screen
  reader users can jump past the nav straight to the main content.
- **Landmarks**: page content now sits inside `<main id="main">`; nav has
  `aria-label`; footer contact block now uses the semantic `<address>` element
  instead of a generic `<div>`.
- **Hamburger menu**: was a clickable `<div>` (invisible to keyboards/screen
  readers) — now a real `<button>` with `aria-expanded` / `aria-controls`,
  kept in sync by `main.js` whenever the menu opens or closes.
- **Booking form**: every `<label>` is now paired to its input via
  `for`/`id`, so clicking a label focuses the field and screen readers
  announce it correctly. Added `autocomplete`, `required`, `aria-required`,
  and a `pattern` for the phone field.
- **FAQ accordion**: buttons now carry `aria-expanded` / `aria-controls`;
  answer panels get `aria-hidden` toggled in sync; a chevron icon rotates for
  a visual open/closed cue.
- **Gallery lightbox**: marked `role="dialog" aria-modal="true"`; opening it
  moves focus to the close button, closing it returns focus to whichever
  thumbnail opened it (previously focus was left stranded).
- **Gallery thumbnails**: were `<div onclick="...">` with no keyboard access
  at all. `main.js` now adds `role="button"`, `tabindex="0"`, an
  auto-generated `aria-label`, and an Enter/Space handler for all 37 of them
  without having to hand-edit every block.
- **Focus rings**: added a visible `:focus-visible` outline sitewide (was
  relying on browser default, which some CSS resets accidentally strip).

## 5. SEO

- **FAQPage schema** added on the homepage, mirroring the visible FAQ
  accordion word-for-word — this is what makes the FAQ eligible for an
  expandable rich result in Google Search.
- **BreadcrumbList schema** added on Gallery / Privacy / Terms, matching the
  visible breadcrumb trail on each.
- **`sitemap.xml`** now has `<lastmod>` dates.
- **Open Graph / Twitter Card** tags completed: added `og:image:width/height`
  (with the *correct* real dimensions, 714×682 — a wrong declared size can
  make some crawlers reject the image preview), `og:site_name`,
  `twitter:title/description/image` on the homepage.
- Nothing was added that isn't true of the real business — no invented review
  counts or star ratings were added to schema, since the site doesn't have a
  verified aggregate rating figure to report. If you later collect a real
  average from Google Business Profile, an `AggregateRating` block can be
  added honestly at that point.

## 6. Performance / Core Web Vitals

- **LCP (hero image)**: preloaded, marked `fetchpriority="high"`, and now
  served as WebP (`wedding-5.webp`, 74 KB vs 101 KB JPEG — 26% smaller) via
  `<picture>` with the original JPEG kept as the fallback for older browsers.
- **Render-blocking CSS**: the Font Awesome stylesheet (used for exactly 3
  footer icons) was a blocking `<link rel="stylesheet">` pulling from a CDN.
  It's now loaded with the `preload`-then-swap pattern so it no longer
  blocks first paint, with a `<noscript>` fallback for the rare visitor
  without JavaScript.
- **CLS**: explicit `width`/`height` added to every image across all four
  pages (hero, hall photos, homepage gallery preview, and all 37 gallery
  thumbnails) so the browser reserves the right space before the image
  loads, rather than after.
- **Connection warm-up**: `preconnect`/`dns-prefetch` added for the Font
  Awesome CDN, WhatsApp, and Google Maps domains the visitor is likely to hit.
- **Image weight**: the Dattkrupa hall photo is now also served as WebP (205 KB
  vs 288 KB — 29% smaller). Two other candidate images (the Friends hall photo,
  and the 37 gallery thumbnails) were tested but WebP either made no
  meaningful difference or was *larger* than the existing JPEG — they were
  deliberately left as JPEG rather than adding complexity for no real gain.
- **Caching**: see the `vercel.json` section above — images cached for a year,
  CSS/JS for a day.

## 7. Semantic HTML / validation

- Fixed a pre-existing stray duplicate `</div>` in the homepage footer (a real
  bug in the original file — browsers silently tolerate it, but it's now
  clean).
- Verified with an HTML5 parser (`html5lib`) and a tag-balance script across
  all four pages: every page has exactly one `<h1>`, every `<img>` has real
  `alt` text, no duplicate `id`s, and every opened tag is closed.
- All JSON-LD blocks (`LocalBusiness`, `FAQPage`, `BreadcrumbList` ×3) were
  parsed with a JSON parser to confirm they're syntactically valid — a common
  cause of "structured data not detected" in Search Console.
- `vercel.json` and `site.webmanifest` were both parsed as JSON to confirm
  validity (Vercel will silently ignore a broken `vercel.json`).

## 8. New files added

| File | Purpose |
|---|---|
| `favicon.svg`, `favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png` | The site had **no favicon at all** — browsers were showing a blank tab icon. Generated a simple gold "F" monogram on your brand maroon, matching the existing palette. |
| `icon-192.png`, `icon-512.png`, `site.webmanifest` | Makes the site installable as a home-screen app on mobile (Lighthouse's PWA/installability checks look for these) and gives Android/iOS a proper icon if someone "adds to home screen." |
| `images/wedding/wedding-5.webp`, `images/namkaran/namkaran-1.webp` | WebP variants for the two images where it gave a real size win (see §6). |

## 9. Things intentionally *not* changed

- **Branding, colors, layout, copy, WhatsApp numbers, package prices** —
  untouched.
- **No JavaScript framework/build step introduced** — this is still plain
  HTML/CSS/JS with zero `npm install`, matching your README's explicit
  "no build step" design goal.
- **Inline `onclick=` handlers kept** rather than rewritten to
  `addEventListener` (see the CSP note in §2) — a stricter CSP is possible
  later but wasn't worth the risk of breaking working code right before
  launch.

---

## Deployment Checklist

**Before deploying:**
- [ ] Double-check the phone numbers, email, and address in `vercel.json`'s CSP
      aren't affected by any future third-party embed you add (Instagram
      widget, chat widget, etc. — you'd need to add that domain to the CSP or
      it will be silently blocked).
- [ ] If you buy `friendsevent.in` (per your README), confirm every
      `https://friendsevent.in/...` URL in `index.html`, `gallery.html`,
      `sitemap.xml`, and `robots.txt` matches the real final domain.

**Deploy (same process as your README, unchanged):**
- [ ] Drag-and-drop the folder into Vercel, or push to GitHub and import —
      still a static site, still zero build step.
- [ ] After deploy, open the live URL and test: mobile menu open/close,
      booking form → WhatsApp, gallery filters, lightbox open/close +
      arrow-key navigation, FAQ accordion.

**Right after going live:**
- [ ] Submit `https://friendsevent.in/sitemap.xml` in Google Search Console
      (per your README — still correct advice).
- [ ] In Search Console → Enhancements, confirm the FAQ and Breadcrumb
      structured data are detected with no errors (can take a few days to
      appear after the first crawl).
- [ ] Run Lighthouse (Chrome DevTools → Lighthouse tab, or
      https://pagespeed.web.dev) against the **live** URL, not localhost —
      CDN caching and real HTTPS materially change the score. If anything
      still flags red, it'll point at a specific element you can paste back
      to me.
- [ ] Verify the favicon shows up in the browser tab and in a Google search
      result (Google sometimes caches the old blank one for a few days).
- [ ] Test the "Add to Home Screen" flow on an Android phone to confirm the
      new manifest/icons work as expected.

**Ongoing:**
- [ ] Keep the WhatsApp number consistent everywhere (per your README) — this
      still applies and wasn't changed.
- [ ] If you add any new external embed/script (a chatbot, a review widget,
      Google Analytics, Meta Pixel, etc.), you'll need to add its domain to
      the `Content-Security-Policy` in `vercel.json` or it will be silently
      blocked by the browser — this is the one trade-off of adding a CSP
      after the fact.
