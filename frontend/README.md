# Caliber

**Precision retail for people who read the spec sheet.**

Caliber is a production-ready **frontend boilerplate** for a multi-category
e-commerce storefront — PC games, PC hardware & components, sports
equipment, and home appliances — built with Next.js App Router, React, and
Tailwind CSS. It's designed to be cloned, skimmed in an afternoon, and
extended into a real product: clean folder structure, reusable components,
a real (if small) design system, and working state management, all sitting
on top of realistic mock data.

This is a **frontend-only** project. There is no backend, database, auth,
or payment processing — see [Roadmap](#roadmap--next-steps) for what a real
deployment would add.

---

## Table of contents

- [Features](#features)
- [Tech stack](#tech-stack)
- [Folder structure](#folder-structure)
- [Getting started](#getting-started)
- [Available scripts](#available-scripts)
- [Architecture notes](#architecture-notes)
  - [Routing](#routing)
  - [Server vs. Client Components](#server-vs-client-components)
  - [State management](#state-management)
  - [Design system](#design-system)
- [Data layer & mock assets](#data-layer--mock-assets)
- [Version decisions worth knowing about](#version-decisions-worth-knowing-about)
- [Roadmap / next steps](#roadmap--next-steps)
- [License](#license)

---

## Features

- **Dark-theme design system** — not a default template palette, but a
  deliberate token set: a neutral brand accent plus a four-color taxonomy
  system (each category owns a color, used structurally in nav underlines,
  card rules, and icons) and a "spec-sheet" visual motif (monospace
  pricing/ratings, SKU-style category codes, hover corner-brackets on
  product cards).
- **Mega-menu navigation** with per-category subcategory panels, deep-linking
  straight into a pre-filtered category page.
- **33 mock products** across 4 categories with realistic pricing, ratings,
  discounts, specs, and descriptions (`data/mockData.js`).
- **Working cart** — Context + `useReducer`, add/remove/update quantity, a
  live count badge, and a cart preview dropdown.
- **Working search** with a real (small) full-text match across name,
  subcategory, and description, plus a "today's deals" page that filters
  and sorts on real discount math (not hardcoded).
- **Fully responsive** — mobile drawer navigation with an accordion category
  list, responsive product grids, no desktop-only shortcuts.
- **Static + dynamic routing** via the App Router: category pages are
  pre-rendered with `generateStaticParams`, search results are rendered on
  demand.
- **Custom 404 and checkout placeholder pages** — no dead links anywhere in
  the app; the cart's checkout button goes somewhere honest instead of
  nowhere.

## Tech stack

| Layer | Choice | Notes |
|---|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router) | Turbopack build, React Server Components |
| UI library | [React 19](https://react.dev) | |
| Language | JavaScript (ES2022+, JSX) | No TypeScript, per project spec |
| Styling | [Tailwind CSS 3.4](https://tailwindcss.com) | See [version notes](#version-decisions-worth-knowing-about) for why v3, not v4 |
| Icons | [lucide-react](https://lucide.dev) | |
| State | React Context + `useReducer` | Cart only; see [State management](#state-management) |
| Fonts | `next/font/google` — Inter, Space Grotesk, IBM Plex Mono | Self-hosted at build time, zero layout shift |
| Linting | ESLint 9 (flat config) + `eslint-config-next` | `next lint` was removed in Next.js 16 |

## Folder structure

```
caliber/
├── .gitignore
├── eslint.config.mjs
├── jsconfig.json
├── next.config.js
├── package.json
├── postcss.config.js
├── README.md
├── tailwind.config.js
├── app/                          # App Router routes
│   ├── globals.css
│   ├── icon.svg                  # auto-detected favicon
│   ├── layout.js                 # root layout: fonts, Navbar, Footer, CartProvider
│   ├── not-found.js               # custom 404
│   ├── page.js                    # homepage: hero + 4 category sections
│   ├── category/
│   │   └── [slug]/
│   │       └── page.js            # dynamic category listing + subcategory filter
│   ├── checkout/
│   │   └── page.js                # honest "not implemented" placeholder
│   ├── deals/
│   │   └── page.js                # all discounted products, computed live
│   └── search/
│       └── page.js                # search results
├── components/
│   ├── home/
│   │   └── HeroBanner.jsx
│   ├── layout/
│   │   ├── CartDropdown.jsx
│   │   ├── Footer.jsx
│   │   ├── MegaMenu.jsx
│   │   └── Navbar.jsx
│   ├── product/
│   │   ├── CategoryProductBrowser.jsx  # client component: subcategory filter
│   │   ├── CategorySection.jsx         # homepage category preview row
│   │   ├── ProductCard.jsx
│   │   └── ProductGrid.jsx
│   └── ui/
│       ├── Badge.jsx
│       ├── Container.jsx
│       └── RatingStars.jsx
├── context/
│   └── CartContext.jsx            # cart state: Context + useReducer
├── data/
│   └── mockData.js                # categories, products, derived helpers
├── lib/
│   ├── categoryMeta.js            # icon + Tailwind class lookups per category
│   └── utils.js                   # cn(), formatPrice(), getDiscountPercent()
└── public/                        # static assets (empty by default)
```

## Getting started

### Prerequisites

- Node.js **20.9+** (Next.js 16 requires it)
- npm, pnpm, or yarn

### Installation

```bash
# unzip the project, then from its root:
npm install
```

### Run the dev server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000).

### Build for production

```bash
npm run build
npm run start
```

> **Note on fonts and network access:** `app/layout.js` uses
> `next/font/google`, which downloads font files at *build time*. If you're
> building behind a firewall/proxy that blocks `fonts.googleapis.com`, the
> build will fail on that step specifically — set `HTTP_PROXY`/`HTTPS_PROXY`,
> or swap to `next/font/local` with self-hosted font files. This project's
> own build was verified in a network-restricted sandbox by temporarily
> swapping to system fonts, confirming everything *except* the Google Fonts
> fetch compiles and runs cleanly — a normal dev machine with internet
> access won't hit this at all.

### Lint

```bash
npm run lint
```

## Architecture notes

### Routing

Everything lives under `app/` using the App Router:

- `/` — homepage, statically generated, composes `HeroBanner` and one
  `CategorySection` per category.
- `/category/[slug]` — statically pre-rendered for all four categories via
  `generateStaticParams`, but rendered dynamically per-request because it
  also reads an optional `?filter=` search param (used by mega-menu
  subcategory links to deep-link straight into a filtered view).
- `/search?q=...` — server-rendered on demand.
- `/deals` — statically generated; filters `data/mockData.js` for any
  product with a live discount rather than maintaining a separate "deals"
  list that could drift out of sync.
- `/checkout` — a static, honest placeholder (see
  [Roadmap](#roadmap--next-steps)).

`params` and `searchParams` are `Promise`s in Next.js 16 Server Components
and are `await`-ed accordingly — see `app/category/[slug]/page.js` and
`app/search/page.js`.

### Server vs. Client Components

The project defaults to Server Components and only opts into `"use client"`
where interactivity actually requires it:

- `CategoryProductBrowser` is a Client Component (subcategory filter state)
  rendered *inside* the Server-Component `CategoryPage` — the page itself
  does the data filtering by category on the server, and only the
  "which subcategory pill is active" state ships as client JS.
- `Navbar` and `ProductCard` are Client Components (menus, cart actions,
  wishlist toggle, hover state).
- Everything else — `Footer`, `CategorySection`, `MegaMenu`, the homepage,
  the category/deals/search pages — stays server-rendered.

### State management

Cart state uses **React Context + `useReducer`**
(`context/CartContext.jsx`), not a standalone library. For a project this
size that's the right tradeoff: zero extra dependencies, predictable
action-based updates (`ADD_ITEM`, `REMOVE_ITEM`, `UPDATE_QUANTITY`,
`CLEAR_CART`), and a shape that's a near-direct port to
[Zustand](https://zustand-demo.pmnd.rs/) or Redux Toolkit if the cart later
needs to persist across sessions, sync with a backend, or share state with
more complex flows than this project covers. `useCart()` is the only
integration point components need to know about, so that migration
wouldn't touch component code.

### Design system

The brief called for "dark theme, premium, gamer-centric but versatile" —
which is easy to read as "black background, one neon-purple accent," a
look that's become the generic default for AI-generated dark UIs. This
project deliberately does something more specific:

- **A four-color taxonomy system**, not one accent color. Each category
  (PC Games, PC Hardware, Sports, Home Appliances) owns a color used
  *structurally* — nav-item underline, card top-rule, category icon,
  subcategory pill — so the color is doing an orienting job, not a
  decorative one. The single "brand" accent (`signal`, an indigo-blue) is
  reserved for actions: buttons, focus rings, the cart badge.
- **A "read the spec sheet" motif** that ties four otherwise unrelated
  categories together: prices, ratings, and SKU codes render in monospace
  (IBM Plex Mono), product cards get a hover-revealed viewfinder/bracket
  frame around the image, and the hero panel shows a small live readout of
  real catalog stats instead of decorative copy.
- **Three type roles used on purpose**: Inter for body/UI text (legible at
  small sizes in dense grids), Space Grotesk for display headings, and
  IBM Plex Mono for numerics specifically.
- **Color tokens** (`tailwind.config.js`): `void` / `panel` / `panel-2` /
  `line` / `paper` / `mute` for surfaces and text, `signal` for the brand
  accent, and `cat.games` / `cat.hardware` / `cat.sports` / `cat.appliances`
  for the taxonomy system.

One Tailwind implementation detail worth flagging if you extend this:
category-accent class names are **not** built dynamically
(`` `text-cat-${accent}` ``) anywhere, because Tailwind's compiler can't see
runtime-constructed strings and would silently drop them from the
production build. Instead, `lib/categoryMeta.js` holds a lookup object
where every full class name is written out literally — extend that file,
not a template string, if you add a fifth category.

## Data layer & mock assets

`data/mockData.js` exports `categories`, `products`, and a handful of
derived helpers (`getProductsByCategory`, `getSubcategories`,
`searchProducts`, `getCatalogStats`, etc.). Every component reads through
these helpers rather than filtering `products` directly, so swapping this
file for real API calls later is a matter of matching the same return
shapes, not rewriting the UI.

**On product imagery:** every `image` field is generated through
[placehold.co](https://placehold.co) rather than linked to real product
photography, box art, or promotional stills, for two reasons:

1. **Reliability.** A dedicated placeholder service with a stable URL
   scheme won't rot the way a hot-linked image from an arbitrary page
   eventually does.
2. **Rights.** Product titles in this catalog are real and accurately
   named — *Batman: Arkham Knight*, *Call of Duty: Modern Warfare III*,
   *Elden Ring*, and so on — the same way any retailer would list them.
   But the box art and character imagery for those titles belongs to their
   respective studios and publishers, and isn't something this project can
   source or redistribute. So every listing, without exception, gets the
   same neutral, category-tinted text placeholder instead of real artwork.

Before shipping this to production, replace the `image` field with real,
licensed photography — your own product shots, a manufacturer's press kit
used under license, or a stock subscription. `next.config.js` already has
`images.remotePatterns` set up for `placehold.co`; add your real image
host(s) there too.

## Version decisions worth knowing about

This project was built against **currently-published package versions**
(verified directly against the npm registry, not assumed from memory) as
of build time, which surfaced a few decisions worth being explicit about:

- **Tailwind CSS 3.4, not 4.x.** Tailwind v4 moved to CSS-first
  configuration (an `@theme` block in CSS instead of `tailwind.config.js`
  as the primary config surface). Since a `tailwind.config.js` file was a
  named project requirement, this project pins to the stable v3 line so
  that file is the real, load-bearing config — not a legacy shim. Migrating
  to v4 later is a well-documented, mechanical upgrade if you want it.
- **Next.js 16 / React 19.** `params` and `searchParams` are `Promise`s in
  Server Components (see [Routing](#routing)); `next lint` was removed in
  favor of running ESLint directly (see `package.json`'s `lint` script and
  `eslint.config.mjs`, which uses ESLint's flat-config format since ESLint
  9+ no longer supports the legacy `.eslintrc.*` format at all).
- **ESLint pinned to the latest 9.x**, not 10.x. At build time, ESLint
  10.9.1 threw an internal error unrelated to this project's code
  (`scopeManager.addGlobals is not a function`, inside ESLint's own
  dependency resolution). `eslint-config-next`'s own `peerDependencies`
  accept `eslint >=9.0.0`, so pinning back to the latest stable 9.x was the
  pragmatic fix rather than chasing a same-day regression in a brand-new
  major version. Worth revisiting next time you bump dependencies.

## Roadmap / next steps

This project intentionally stops at the frontend. Natural next steps, in
roughly the order a real project would tackle them:

1. **Product detail pages** (`app/product/[id]/page.js`) — the category
   page's `generateStaticParams` + dynamic route pattern is a direct
   template for this.
2. **Real backend / CMS** — swap `data/mockData.js`'s exports for calls to
   a real product API or headless commerce platform (Shopify, Medusa,
   Commerce Layer, or a custom service); keep the same function signatures
   and every component keeps working unmodified.
3. **Checkout & payments** — Stripe (or similar) behind the `/checkout`
   route that's currently a placeholder.
4. **Auth & accounts** — the navbar's account icon is currently
   non-functional; wire up NextAuth.js or a similar provider.
5. **Persisted cart** — swap `CartContext`'s in-memory state for
   `localStorage` (client-only) or a server-synced cart tied to a user
   session.
6. **Testing** — no test suite is included; Vitest + React Testing Library
   for components, Playwright for the checkout/search/filter flows.
7. **Accessibility audit** — the mega menu and mobile drawer have baseline
   keyboard/`aria-*` support, but a full audit (focus trapping in the
   mobile drawer, roving tabindex in the mega menu) is worth doing before
   production.
8. **i18n** — if this expands beyond one locale/currency.

## License

This is a portfolio/demo boilerplate, provided as-is for learning and
reuse. Product names referenced in the mock catalog (games, hardware,
appliances, and their respective publishers/manufacturers) are trademarks
of their respective owners and are used here only as realistic example
data, not as an affiliated or endorsed product.
