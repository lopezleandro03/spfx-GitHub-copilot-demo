# NXP Semiconductors — SPFx Dashboard Demo

A SharePoint Framework (SPFx) web part showcasing an **NXP Semiconductors** branded intranet landing page with a modern, data-rich dashboard experience.

## Features

| Feature | Description |
|---|---|
| **Animated Hero Banner** | Gradient background with particle effects, NXP branding, and personalized greeting |
| **KPI Dashboard** | Animated counters displaying Revenue, Employees, Patents & Manufacturing Sites |
| **Product Portfolio** | Interactive cards for Automotive, IoT, Mobile & Infrastructure segments |
| **News Feed** | Filterable announcements with category tabs |
| **Quick Access Links** | Shortcuts to key intranet resources |
| **Stock Ticker** | NXPI NASDAQ display widget |
| **Responsive Layout** | Adapts to all screen sizes |

## Tech Stack

- SharePoint Framework (SPFx) 1.20
- React 17
- TypeScript 4.7
- SCSS Modules
- Fluent UI

## Getting Started

```bash
# Install dependencies
npm install

# Serve locally (opens SharePoint Workbench)
gulp serve

# Build for production
gulp bundle --ship
gulp package-solution --ship
```

## Project Structure

```
src/
└── webparts/
    └── nxpDashboard/
        ├── NxpDashboardWebPart.ts          # Web part entry point
        ├── NxpDashboardWebPart.manifest.json
        ├── components/
        │   ├── NxpDashboard.tsx             # Main dashboard component
        │   ├── NxpDashboard.module.scss     # Styles (NXP brand colors)
        │   └── INxpDashboardProps.ts        # Props interface
        └── loc/
            ├── en-us.js                     # Localization strings
            └── mystrings.d.ts               # String typings
```

## Brand Colors

| Name | Hex | Usage |
|---|---|---|
| NXP Orange | `#f9a825` | Primary accent, highlights |
| NXP Dark | `#0d1b2a` | Hero backgrounds, headers |
| NXP Blue | `#1565c0` | Secondary accent, IoT segment |
| NXP Green | `#2e7d32` | Sustainability, positive indicators |
| NXP Purple | `#6a1b9a` | Infrastructure segment |

## Deployment

1. Run `gulp bundle --ship` and `gulp package-solution --ship`
2. Upload `sharepoint/solution/nxp-dashboard-demo.sppkg` to SharePoint App Catalog
3. Add the **NXP Dashboard** web part to any SharePoint page

---

*Demo built to showcase SPFx development capabilities for NXP Semiconductors.*
