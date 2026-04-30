# Fluide Marketing Website

> **fluidegroup.com** — The official marketing and product information website for Fluide Group.

**One Africa. Connected by Trust.**

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| i18n | next-intl (EN / FR) |
| Font | Plus Jakarta Sans (Google Fonts) |
| Deployment | Vercel |

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/fluidegroup/fluide-web.git
cd fluide-web

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Project Structure

```
src/
├── app/                   # Next.js App Router pages
│   ├── page.tsx           # Homepage (/)
│   ├── layout.tsx         # Root layout (header, footer, fonts)
│   ├── globals.css        # Global styles & design tokens
│   ├── not-found.tsx      # 404 page
│   │
│   ├── products/          # Product landing pages
│   │   ├── page.tsx       # /products (hub)
│   │   ├── fluide/        # /products/fluide
│   │   ├── pulse/         # /products/pulse
│   │   ├── lite/          # /products/lite
│   │   ├── capital/       # /products/capital
│   │   ├── caas/          # /products/caas
│   │   └── virtual-managers/ # /products/virtual-managers
│   │
│   ├── pricing/           # Pricing pages
│   │   ├── page.tsx       # /pricing (overview)
│   │   ├── subscription/  # /pricing/subscription
│   │   ├── additional-services/
│   │   ├── virtual-managers/
│   │   ├── partner-portal/
│   │   └── fluide-lite/
│   │
│   ├── solutions/         # Persona solution pages (11 pages)
│   │   ├── business-owners/
│   │   ├── startups/
│   │   ├── ngos/
│   │   ├── investment-funds/
│   │   ├── financial-institutions/
│   │   ├── hr-finance/
│   │   ├── accountants/
│   │   ├── auditors/
│   │   ├── esos/
│   │   ├── workers/
│   │   └── informal-traders/
│   │
│   ├── company/           # Company pages (about, press, careers, contact)
│   ├── legal/             # Legal pages (privacy, terms, security, cookies, imprint)
│   ├── blog/              # Blog index
│   ├── help/              # Help Center
│   ├── faq/               # FAQs
│   ├── guides/            # Guides
│   ├── webinars/          # Webinars
│   ├── signup/business/   # Registration form
│   ├── partners/apply/    # Partner application
│   └── login/             # Login page
│
├── components/            # Reusable React components
│   ├── Header.tsx         # Global header with mega-menu
│   ├── Footer.tsx         # Global footer
│   ├── FluideWordmark.tsx # SVG logo component
│   ├── GenericPage.tsx    # Reusable page template
│   └── ui.tsx             # Design system components
│
├── i18n/
│   └── request.ts         # next-intl server config
│
├── lib/
│   └── actions.ts         # Server actions (locale switching)
│
└── messages/
    ├── en.json            # English translations
    └── fr.json            # French translations
```

---

## Design System

### Colour Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `surface` | `#fbf8ff` | Page background |
| `surface-low` | `#f4f2ff` | Secondary areas |
| `primary` | `#0f1546` | Headings, CTAs |
| `accent` | `#9cf0da` | Accent buttons, highlights |
| `accent-dark` | `#4dd9b8` | Hover states |

### Typography

- **Font**: Plus Jakarta Sans (Google Fonts)
- **Headings**: 700–800 weight, tight tracking
- **Body**: 400–500 weight, comfortable line-height

### Components

| Component | Usage |
|-----------|-------|
| `<Button>` | All CTAs — variants: primary, accent, outline, ghost-light |
| `<Card>` | Content cards — variants: light, dark, glass, accent |
| `<GlassCard>` | Glassmorphism containers (header overlays) |
| `<Section>` | Page sections with consistent padding |
| `<Headline>` | Page and section headings |
| `<SectionLabel>` | Eyebrow labels above headings |
| `<GenericPage>` | Reusable page template for product/solution pages |
| `<ProductCard>` | Product listing cards |

---

## Bilingual Support (EN/FR)

Language is stored in a cookie (`locale=en|fr`) and toggled via the language button in the header.

To add translations, edit:
- `src/messages/en.json`
- `src/messages/fr.json`

Use the `useTranslations()` hook from `next-intl` in any component.

---

## Screen Inventory

All 40+ screens from the product specification are implemented:

| ID | URL | Status |
|----|-----|--------|
| H-01 | `/` | ✅ |
| H-02 | `/products` | ✅ |
| P-01–P-06 | `/products/*` | ✅ |
| PR-01–PR-06 | `/pricing/*` | ✅ |
| S-01–S-11 | `/solutions/*` | ✅ |
| R-01–R-05 | `/blog`, `/help`, `/faq`, `/guides`, `/webinars` | ✅ |
| C-01–C-04 | `/company/*` | ✅ |
| L-01–L-05 | `/legal/*` | ✅ |
| X-01 | `/signup/business` | ✅ |
| X-02 | `/partners/apply` | ✅ |

---

## Deployment (Vercel)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or connect the GitHub repository directly in the Vercel dashboard. No environment variables required for the base deployment.

---

## Accessibility

- WCAG 2.1 AA compliant
- Colour contrast ≥ 4.5:1 for all text
- Focus rings on all interactive elements
- ARIA labels on icon-only buttons
- Keyboard navigable header and menus
- Minimum 44×44px tap targets

---

## Performance

- All images use WebP format with lazy loading
- `next/dynamic` for non-critical components
- Google Fonts with `display: swap`
- Tailwind CSS purges unused styles in production

---

## Contact

- Website: [fluidegroup.com](https://fluidegroup.com)
- Email: hello@fluidegroup.com
- Location: Douala, Cameroon

---

*© 2026 Fluide Group — One Africa. Connected by Trust.*
