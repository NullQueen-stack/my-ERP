# SAAG — Complete Inventory Management
### A product portfolio website for Nahdat Group

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

To build for production:

```bash
npm run build
```

Output goes to `dist/`.

## Project structure

```text
src/
 ├── components/
 │    ├── ui/                 # Shared primitives (Container, SectionHeader,
 │    │                         Charts, Cards, Badges, Counters, etc.)
 │    ├── Navbar.jsx
 │    ├── Hero.jsx
 │    ├── Features.jsx
 │    ├── DashboardPreview.jsx     # Interactive tabbed dashboard demo
 │    ├── ProductManagement.jsx
 │    ├── CatalogHierarchy.jsx
 │    ├── WarehouseManagement.jsx
 │    ├── PurchaseManagement.jsx
 │    ├── SalesManagement.jsx
 │    ├── StockManagement.jsx
 │    ├── StockAlerts.jsx
 │    ├── SupplierManagement.jsx
 │    ├── CustomerManagement.jsx
 │    ├── InvoiceManagement.jsx
 │    ├── Reports.jsx
 │    ├── UserManagement.jsx
 │    ├── FeatureSummary.jsx
 │    ├── WhySaag.jsx
 │    ├── CTA.jsx
 │    └── Footer.jsx
 ├── data/
 │    └── mockData.js          # All sample data used across the site
 ├── assets/
 │    ├── images/               # Drop real logos/images here (see README inside)
 │    └── videos/
 ├── App.jsx
 ├── main.jsx
 └── index.css                  # Tailwind v4 theme tokens (colors, fonts)
```

## Replacing placeholders

- **Nahdat Group logo**: search for `[ NAHDAT GROUP LOGO ]` in `Navbar.jsx` and
  `Footer.jsx` and swap the placeholder `<div>` for an `<img>` pointing at
  `src/assets/images/nahdat-logo.png`.
- **SAAG logo**: search for `[ SAAG LOGO ]` in `InvoiceManagement.jsx`.
- **Sample data**: everything shown in tables, charts and cards comes from
  `src/data/mockData.js` — edit that file to reflect real products, stock
  levels, suppliers, customers, etc.
- **Contact details**: phone/email/address placeholders live in `Footer.jsx`.

## Stack

React 19 · Vite · Tailwind CSS v4 · Framer Motion · react-icons

Charts (line/bar/donut) are hand-built with SVG + Framer Motion — no external
charting library required.
