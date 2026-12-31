# Hashir Rajeef — portfolio

A single-page freelance portfolio built to win clients: React + Vite + Tailwind CSS v4,
with Framer Motion for the animation. All content lives in one config file.

---

## Run it locally

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:5173.

```bash
npm run build
```

```bash
npm run preview
```

---

## Deploy to GitHub Pages

In the repository's **Settings → Pages**, select **GitHub Actions** as the publishing source. The workflow builds and publishes pushes to `main` at <https://hashirr786.github.io/webdev_portfolio/>.

To test the same build locally, run `npm run build:pages`, then `npm run preview -- --base=/webdev_portfolio/`.

## Deploy to Vercel

**Option A — the dashboard (easiest)**

1. Push this folder to a GitHub repo.
2. Go to vercel.com → **Add New… → Project** → import the repo.
3. Vercel detects Vite on its own. Framework **Vite**, build `npm run build`,
   output `dist` — all pre-filled. Click **Deploy**.
4. Add your domain under **Settings → Domains**.

**Option B — the CLI**

```bash
npm i -g vercel
```

```bash
vercel --prod
```

`vercel.json` is already here with cache and security headers, so there is nothing
else to configure.

---

## Editing the site

**Everything is in [`src/data/site.config.js`](src/data/site.config.js).** Text,
links, projects, prices, nav items, form options. You should not need to open a
component to change content.

Search that file for `TODO` — those are the placeholders to replace before launch.

---

## Before you go live — checklist

| # | What | Where |
|---|------|-------|
| 1 | Real email address | `site.contact.email` in the config |
| 2 | Real WhatsApp number (`91` + 10 digits, no spaces) | `site.contact.whatsapp` |
| 3 | Live URLs for the three featured projects | `featuredProjects[].live` |
| 4 | Your real prices | `pricing[].price` |
| 5 | Contact-form key for direct submissions | see **Contact form** below |
| 6 | Your domain, in **four** places | `site.url`, plus `index.html`, `public/robots.txt`, `public/sitemap.xml` |
| 7 | Export `public/og-image.svg` to `og-image.png` at 1200×630 | social previews need PNG/JPG, not SVG |

### Contact form

With the default placeholder credentials, the form opens a prefilled Gmail draft in a new tab.

**Formspree (default, 2 minutes):**

1. Sign up at [formspree.io](https://formspree.io) and create a form.
2. Copy the form ID out of the endpoint `https://formspree.io/f/**xxxxxxxx**`.
3. Paste it into `site.form.formspreeId`.

**EmailJS instead:** set `site.form.provider` to `'emailjs'` and fill in
`serviceId`, `templateId` and `publicKey`. The form posts to the EmailJS REST API
directly, so no extra package is needed — but you must turn on
**Account → Security → Allow EmailJS API for non-browser applications**, otherwise
EmailJS rejects the request. Your template needs variables named `whatsapp`,
`email` and `message`.

The form has a honeypot field and posts JSON; both providers handle that natively.

### Images

Featured project screenshots are stored as WebP files in `public/images/`.
When replacing a screenshot, update its path, alt text, and pixel dimensions
in `featuredProjects` so the card reserves the right amount of space.

---

## Why React + Vite (and not Next.js)

Next.js is the right answer when you need server rendering, routing, an API layer
or incremental static regeneration. This site has **one page, no routes and no
server-side data** — none of that applies, and Next's App Router would add a
framework's worth of concepts to maintain for no gain.

What matters for SEO here is that the crawler sees a real `<title>`, meta
description, Open Graph tags and JSON-LD in the initial HTML response. All of that
is static and lives in `index.html`, so it is served the same way Next would serve
it. Vite then ships a smaller bundle, builds in a few seconds, and deploys to
Vercel as plain static files — which is the cheapest and fastest thing to host.

If you later add a blog with dozens of posts, or a client dashboard behind a login,
move to Next.js then. For a one-page site that must load fast on a 4G phone in
Kerala, Vite is the better tool.

---

## What is in here

```
personal_web/
├── index.html                  # SEO meta, Open Graph, Twitter cards, JSON-LD, font preload
├── package.json
├── vite.config.js              # React + Tailwind plugins, vendor/motion chunk split
├── vercel.json                 # cache + security headers
├── public/
│   ├── bg.mp4                  # muted desktop background loop
│   ├── bg-poster.jpg           # first frame for loading, mobile, and reduced motion
│   ├── favicon.svg
│   ├── og-image.svg            # export to og-image.png at 1200×630
│   ├── robots.txt
│   ├── sitemap.xml
│   └── images/
│       ├── doc-clearence.webp
│       ├── wellspace.webp
│       └── wedding-planner.webp
└── src/
    ├── main.jsx                # React entry
    ├── App.jsx                 # section order
    ├── index.css               # Tailwind v4 charcoal theme and reduced-motion rules
    ├── data/
    │   └── site.config.js      # ← ALL content lives here
    └── components/
        ├── Nav.jsx             # sticky header, scroll-spy, mobile menu
        ├── Hero.jsx            # h1, CTAs, trust stats
        ├── Services.jsx        # four service cards
        ├── FeaturedWork.jsx    # three case studies with screenshots
        ├── MoreProjects.jsx    # compact project grid
        ├── Process.jsx         # Discuss → Design → Build → Launch
        ├── Pricing.jsx         # three project tiers
        ├── WhyMe.jsx           # six trust points
        ├── Contact.jsx         # form + WhatsApp + email
        ├── Footer.jsx          # socials, copyright, back-to-top
        └── ui/
            ├── Icon.jsx        # inline SVG set — no icon font, no extra request
            ├── Reveal.jsx      # scroll-reveal wrapper
            ├── VideoBackground.jsx
            └── SectionHeading.jsx
```

---

## Notes on the build

**SEO.** Semantic landmarks throughout (`header`, `nav`, `main`, `section`,
`footer`), exactly one `<h1>` (in the hero), every section labelled by its own
heading via `aria-labelledby`, alt text on every image, canonical URL, and a
JSON-LD `@graph` carrying both `Person` and `ProfessionalService`.

**Performance.** No icon library, no animation library beyond Framer Motion, and
no canvas. The hero background is three blurred CSS gradients animated with
`transform` only, so it runs on the GPU and never touches layout. Fonts preconnect
and preload with `display=swap`. `react`/`react-dom` and `framer-motion` split into
separate chunks so a content change does not bust the vendor cache. Images carry
explicit `width`/`height`, so there is no layout shift.

**Accessibility.** Keyboard reachable end to end, a skip link before the nav, a
visible focus ring on every interactive element, ARIA labels on all icon-only
buttons, form status announced through `aria-live`, and the mobile menu closes on
<kbd>Escape</kbd> while locking background scroll.

**Motion.** Every animation checks `prefers-reduced-motion` — in JS through Framer
Motion's `useReducedMotion`, and again in CSS as a global backstop. The custom
cursor only appears on devices with a fine pointer, and it never hides the real
system cursor.

**Lighthouse.** Expect 90+ across the board on the deployed build. Test the
production build (`npm run build && npm run preview`) or the Vercel URL — the dev
server is not a fair measurement.
