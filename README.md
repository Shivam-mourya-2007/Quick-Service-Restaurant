# NoCapDeals

Compare food app prices to find the lowest deal in one place. **Dine more. Pay less.**

## Folder Structure

```text
nocapdeals/
├─ apps/
│  └─ web/                  # Vite + React + Tailwind CSS v4 frontend (@nocapdeals/web)
│     ├─ public/
│     └─ src/
│        ├─ app/            # App entry, React Router setup, NotFound page
│        ├─ assets/         # Optimized WebP & SVG assets
│        ├─ components/     # Shared layout (AppShell) and UI primitives
│        ├─ features/       # Feature-scoped screens (onboarding, auth)
│        ├─ hooks/          # Custom hooks (useSplashReady)
│        ├─ lib/            # App constants
│        └─ styles/         # Tailwind v4 theme tokens & base styles
├─ docs/                    # Architecture & design docs
├─ scripts/                 # One-off utility scripts (image optimization)
├─ .env.example             # Example environment variables
└─ package.json             # npm workspaces root
```

## Getting Started

### Prerequisites

- Node.js 20+ and npm 10+

### Install

```bash
npm install
```

### Run Development Server

```bash
npm run dev:web
```

### Build & Lint

```bash
npm run lint
npm run build:web
```
# Quick-Service-Restaurant
# Quick-Service-Restaurant
