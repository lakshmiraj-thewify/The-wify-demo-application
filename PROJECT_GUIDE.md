# TheWiFy Static Demo Project Guide

## Purpose

TheWiFy Static Demo is a frontend-only React application that presents an MSP and client Wi-Fi administration console. It uses realistic static data and local React state to demonstrate navigation, dashboards, forms, filters, and responsive layouts without connecting to production services.

## Technology

- React
- Vite
- Plain CSS
- JavaScript/JSX
- Node.js 20 or newer

## Installation

From the project directory:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create and preview a production build:

```bash
npm run build
npm run preview
```

## Demo login

The login screen has two local demo profiles:

| Profile | Username | Password |
| --- | --- | --- |
| MSP | `admin@thewify.demo` | `TheWiFyMSP2026!` |
| Client | `manager@bluewave.demo` | `BluewaveClient2026!` |

These credentials are fictional and must not be used as production authentication.

## Source map

- `src/main.jsx` — React entry point.
- `src/App.jsx` — application shell, login, navigation, shared icons, module views, and local interactions.
- `src/data.js` — static navigation definitions and demo records.
- `src/styles.css` — shared console styling, dashboard styles, responsive rules, and module-specific layouts.
- `index.html` — Vite document shell.
- `package.json` — scripts and npm dependencies.
- `requirements.txt` — runtime and dependency checklist.

## Application behavior

- Navigation is role-aware and collapsible.
- Settings contains Users and General sub-modules.
- General contains Profile, Branding, Security, Notifications, Payment, Templates, and Integrations tabs.
- Analytics range and grouping controls update the displayed demo metrics and charts.
- Payments, templates, users, settings forms, filters, toggles, and action buttons use local React state.
- Refreshing the browser restores the original static demo state.
- New tabs and preview actions are generated locally where supported.

## Data and integration boundaries

There is no backend, database, API authentication, RADIUS connection, payment gateway, SMS provider, email provider, or external analytics connection. All records and metrics are demonstration data. Do not place secrets, production credentials, customer data, or API keys in this project.

## Validation checklist

Run the production build after source changes:

```bash
npm run build
```

Before handing off a UI change, verify the affected module in the browser at desktop and narrow viewport widths. Check navigation state, filters, buttons, empty states, and that no console errors are introduced.

## Extension guidance

Prefer the existing `Icon` component, shared panel patterns, and local state conventions before adding new UI primitives. Keep new demo records in `src/data.js` when they are shared by multiple modules. Keep module-specific temporary state in its component. If this demo is connected to a real service, replace local state and static data through typed API adapters and retain server-side authorization.
