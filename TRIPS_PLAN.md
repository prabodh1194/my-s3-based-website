# Trips move — plan & checklist

Goal: Kerala trip page joins prabodhagarwal.com under a new **Trips** section,
redesigned in the Retro Poster × Energy Rings language with the beach palette
and background photos. Past trips (Pondicherry, Goa, Hampi, Mysore) get
"coming soon" entries; adding them later = one data entry + one folder.

## Sources (already extracted, do not re-derive)

Beach palette pins (3 pins on in.pinterest.com/prabodh1194/beach-color-palette),
hexes printed on the pin images:

- Pin 1: Darlington `#ACCAB2`, Beeswax `#E9A752`, Grenadine `#D44720`, Cafe Latte `#78614D`
- Pin 2: Keppel `#6CC2B1`, Cinnabar `#EC5D3D`, Almond `#E9DACD`, Dim Gray `#72665C`
- Pin 3: Ocean Breeze `#00C8D7`, Palm Green `#1E7A5A`, Sunset Coral `#FF6F61`, Sand Beige `#E6D3B3`

Poster system (gist 3ba2c3f782ff9a48301f6cef7d9a7ee8, Retro Poster × Energy Rings):

- Fields: blue-black `#0A0C12`, cream paper `#F2E9DC`, paper-2 `#D9D1CA`,
  deep petrol `#023661`, gallery `#0B369A`, plum `#3F3A42`, slate `#4B607F`
- Ember ramp: terracotta `#C34811` → burnt `#DB5227` → fire `#F3701E` → ember `#FF9E6B` → gold `#E8C86A`
- Ink on paper `#16181D`, body `#45403A`, dim `#5C554B`; small orange labels on
  paper MUST be `#8A3A14`; fire `#F3701E` ALWAYS takes dark ink text, never white
- Type: Anton display (uppercase poster, sentence-case subpage heads),
  Fraunces italic ONLY on `<em>` in heads, Inter body, mono eyebrows
  11px/700/.14em uppercase (one voice site-wide)
- Flat chrome: no shadows/glow/blur/backdrop-filter; gradients only in the
  ember-wave cover (`150deg` terracotta→ember-deep→cover-deep `#A83E0E`)
- 7-step mosaic card cycle: fire → cream `#E8D8C9` → sage `#87A878` →
  lilac `#B9B4C8` → white `#FFFDF8` → ember `#FF9E6B` → gold `#E8C86A`, ink text
- One left edge (logo.left == h1.left), mobile padding-inline 16px

## Architecture decisions

- Canonical home: `prabodhagarwal.com/trips/` (React route, data-driven list)
  + `prabodhagarwal.com/trips/kerala-2026/` (static page in `public/`, works on
  any static host with no SPA fallback; direct URL loads without the bundle).
- Trips list lives in ONE array at top of `src/Trips.js`. Adding a trip later:
  add entry `{slug,title,place,date,blurb,photo,status}` + folder
  `public/trips/<slug>/index.html` (copy kerala folder as template).
- `kerela-trip` GitHub Pages copy stays live for now (domain is NXDOMAIN, see
  below). Phase 2 after domain is back: replace it with a redirect to
  `/trips/kerala-2026/`.
- Hosting: site moves S3 → GCP. Audit (12 Dec 2026) found: the domain is
  NOT registered at all (Verisign: no match), no website bucket exists in any
  checked project, and `gsutil` is broken on this machine (Python 3.15) — use
  `gcloud storage`. Recommended: Firebase Hosting on project
  `gen-lang-client-0006564151` (billing open) — `firebase.json` in repo root
  carries the SPA rewrite + cache headers. GCS alternative commands are in
  the audit report summary under Phase 2. First step is registering the domain.
- AWS terraform under `deployment/` stays untouched (legacy record).

## Tracks

| Track | Owner | Files |
|---|---|---|
| A. Kerala redesign | main session | `kerela-trip/index.html` via `/tmp/build_compact.py`, PDF, README |
| B. Trips index (React) | spawned agent | `my-s3-website/src/Trips.js`, `src/Trips.css`, routes in `src/App.js`, nav in `src/Top.js` |
| C. GCP deploy audit | spawned agent, read-only | report only: bucket/project/DNS/deploy command |

## Field assignment for Kerala page (poster fields × beach hues)

- Body/paper: `#F2E9DC` paper, ink `#16181D`, body `#45403A`
- Nav bar: paper, 2px ink bottom border, Anton wordmark; chips = mono labels
- Hero: Kovalam photo (`assets/hero.jpg`) + FLAT solid scrim `rgba(10,12,18,.55)`
  (no gradient in chrome), Anton uppercase title, Fraunces italic on "Arabian Sea",
  eyebrow mono `#FFB25E` on dark; pills outline paper; warn pill = fire `#F3701E` + ink text
- Days section: paper field, terracotta top rule; times in `#8A3A14` mono
- Food: Darlington/sage field `#ACCAB2`-tint paper mix, ink text; sadya photo strip
- Cabs: petrol `#023661` dark band, `#EDEFF2` text, eyebrow `#FFB25E`,
  tel buttons fire `#F3701E` with `#16181D` text (contrast law)
- Book/pack: gold `#E8C86A` field, ink text, ink checkboxes
- Extras: aqua/Keppel field `#A0C9CB`/`#6CC2B1` tint, ink text; sunset photo strip
- Checks: plum `#3F3A42` dark band, snow text, fire accents
- Footer: blue-black `#0A0C12`, `#9AA6B2` dim text
- Photo strips: temple (Days), sadya (Food), sunset-palms (Extras), flat 1px
  ink frame, radius 14, height ~120px crop, lazy. Never behind body text.
- Print: hide hero img, strips, signature/walks details; flat fields print as ink text

## Checklist

### Done in discovery
- [x] opencode session resumed; existing compact page audited (all tel/mail, checklist keys preserved)
- [x] Pinterest board: 3 pins identified, all 12 hexes read off pin images
- [x] Gist read: tokens, type stack, mosaic cycle, contrast laws, no-shadow/blur rules
- [x] Repos inspected: kerela-trip (GH Pages), my-s3-based-website (CRA + react-router v6, dark theme)
- [x] DNS audit: prabodhagarwal.com is NOT REGISTERED (Verisign no-match, NXDOMAIN) — must be registered before any deploy; Route53 has zero hosted zones
- [x] GCP audit: no website bucket in any project; only viable target is gen-lang-client-0006564151 (billing open); gsutil broken on this machine (Python 3.15), use `gcloud storage`; Firebase APIs currently disabled there

### A. Kerala redesign (kerela-trip)
- [x] Generator CSS: poster tokens, Anton/Fraunces/Inter/mono, flat fields, no blur/shadow/backdrop
- [x] Hero photo block + glance card; photo strips in Days/Food/Extras
- [x] Section fields per assignment above; contrast pairs computed ≥4.5:1 (≥3:1 large display)
- [x] Regenerate, audit content preserved, regen PDF (7pp, photos hidden in print), screenshot viewed
- [x] Commit + push kerela-trip; verify GH Pages

### B. Trips index (my-s3-based-website, spawned agent)
- [x] `src/Trips.js`: TRIPS array at top (Kerala live; Pondicherry, Goa, Hampi, Mysore coming soon)
- [x] `src/Trips.css`: poster mosaic cards (7-step cycle), Anton heads, mono labels, paper field
- [x] Route `/trips` in `src/App.js`; `trips` link in `src/Top.js` nav
- [x] `npm run build` passes (pre-existing warnings only); `/trips` renders in browser at 1440px and 390px

### C. Integration + GCP (main session)
- [x] Copy colored page to `public/trips/kerala-2026/` (+ 4 photos, PDF); breadcrumb to `/trips/`
- [x] GCP audit received (domain unregistered, no bucket, Firebase recommended); README deploy = Firebase Hosting, `firebase.json` added; Makefile left on legacy S3 by choice
- [x] Full build; served locally with SPA fallback; screenshots viewed (/trips, /trips/kerala-2026/)
- [x] Commit + push my-s3-based-website (only intended files; leave bun.lock, modern-blog-design.html)

### Phase 2 (after domain live — not in this pass)
- [ ] Register prabodhagarwal.com, `firebase init hosting` + custom domain on gen-lang-client-0006564151, `firebase deploy --only hosting`, verify https://prabodhagarwal.com/trips/ (GCS alternative: dotless bucket `pbd-website`, `gcloud storage buckets update --web-main-page-suffix=index.html --web-error-page=index.html`, then `gcloud storage rsync -r -d build gs://pbd-website`)
- [ ] Replace kerela-trip GH Pages index with redirect to /trips/kerala-2026/
- [ ] Add Pondicherry / Goa / Hampi / Mysore pages (one TRAVELS entry + folder each)

## Risks / open items

- GCP bucket + project for the website: unknown (audit track C).
- GCS website hosting needs index/error docs for the `/trips` SPA route;
  the static Kerala page works regardless. Firebase Hosting would give
  rewrites — audit to recommend.
- Google Fonts CDN on the static page (Anton/Fraunces/Inter, swap) vs
  system stacks: CDN chosen for poster fidelity; fallbacks keep it readable offline.
