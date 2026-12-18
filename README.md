# TheWiFy Static Demo Console

A React + Vite frontend demo based on the TheWiFy MSP module walkthrough and the static demo implementation plan. The interface follows the supplied console screenshot style: dark left navigation, light workspace, compact cards, tables, health summaries and activity panels.

## Run locally

Requirements: Node.js 20+ (Node.js 22 recommended).

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173).

Create a production build:

```bash
npm run build
npm run preview
```

## Demo access

The welcome screen provides separate local-only credentials for each demo profile. There is no backend authentication or database. Use either:
- **MSP profile** — Sai Solutions (`TW-00030`)
- **Client profile** — Bluewave Hospitality (`CL-00124`)

Demo credentials:
- **MSP:** `admin@thewify.demo` / `TheWiFyMSP2026!`
- **Client:** `manager@bluewave.demo` / `BluewaveClient2026!`

These are fictional demonstration profiles. The Client dataset represents the one client linked to the MSP demo workspace.

## Included modules

- Dashboard: Overview, Approvals
- Clients: All Clients, Tiers, Automation
- Network: Locations, Routers
- Access: User Groups, Permissions, Plans, Vouchers, Payments
- Portal: Portal Studio, Templates, Ads, Ad Marketplace, AI Ads, Guest Feedback, Authentication Types
- Monitoring: Guests, Analytics, Sessions, RADIUS Health, RADIUS Logs, Audit Logs
- Support: Tickets, Communications, Incidents, Notifications, Feature Management
- Settings: Users, Organisations, General, Branding, Profile, Security, Integrations

The Client profile receives a reduced navigation and the same linked sample records, filtered to the single Client organisation.

## What works

- Role/profile selection for MSP or Client walkthroughs.
- Module navigation and responsive layout.
- Search across visible table records, table sorting by clicking column headings, status filters and record detail dialogs.
- Local simulated create flows for locations, routers, plans, tickets, user groups and ads.
- Simulated approval/rejection, ticket status updates, notification read state, permission toggles and settings previews.
- Dashboard cards, charts, activity feed, network health and consistent shared sample records.
- Portal preview with a live primary-colour picker, hex input and presets; sample AI ad creative, authentication type preview, onboarding workflow preview and feedback list.

## Demo boundaries

This is a standalone frontend static-data demo. It does not connect to production authentication, APIs, databases, routers, RADIUS, payment gateways, SMS, email or AI services. Simulated edits are held in React state and reset when the page is refreshed. Sample metrics are not live telemetry. No real guest connectivity, voucher redemption, payment, external message or account provisioning occurs.

## Project structure

```text
thewify-static-demo/
├── index.html
├── package.json
├── requirements.txt
├── PROJECT_GUIDE.md
├── README.md
└── src/
    ├── App.jsx       # Application shell, navigation, screens and interactions
    ├── data.js       # Centralised fixed MSP/Client demo dataset and module navigation
    ├── main.jsx      # React entry point
    └── styles.css    # Responsive console styling
```

See [PROJECT_GUIDE.md](PROJECT_GUIDE.md) for the architecture overview, module behavior, extension guidance, and validation checklist. `requirements.txt` lists the Node.js runtime and npm dependency requirements.

## Integration note

This project is delivered as a standalone React application because the existing production repository/source tree was not supplied in this request. Before integrating it into the production app, map its mock data provider to the existing API response types and retain the production authentication and authorisation flow. Do not use the demo profile selector as production authentication.
