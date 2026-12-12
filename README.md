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
│        ├─ features/       # Feature-scoped screens (onboarding, auth, home, admin)
│        ├─ hooks/          # Custom hooks (useSplashReady, useAuth)
│        ├─ lib/            # App constants & Supabase client
│        └─ styles/         # Tailwind v4 theme tokens & base styles
├─ supabase/
│  └─ migrations/           # PostgreSQL schema & RLS migrations
├─ docs/                    # Design docs
├─ scripts/                 # Utility scripts (image optimization, screenshots)
└─ package.json             # npm workspaces root
```

## Getting Started

### Prerequisites

- Node.js 20+ and npm 10+

### Install

```bash
npm install
```

### Configure Environment

Copy `apps/web/.env.example` to `apps/web/.env` and fill in your Supabase URL and publishable key:

```bash
cp apps/web/.env.example apps/web/.env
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
