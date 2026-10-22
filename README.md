# PlayMafia Frontend

Frontend app for [playmafia.io](https://playmafia.io), built with React, TypeScript, and Vite.

## Tech Stack

- React 19 + TypeScript
- Vite 7
- Tailwind CSS 4
- React Router
- Redux Toolkit
- TanStack Query
- Wallet integrations: `wagmi`, `RainbowKit`, `ethers`, `viem`, `web3`

## Prerequisites

- Node.js 20.19+ or 22.12+ (required by Vite 7)
- npm (this repo uses `package-lock.json`)

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Create an environment file:

```bash
# .env.local
VITE_WALLET_CONNECT_PROJECT_ID=your_walletconnect_project_id
```

3. Start development server:

```bash
npm run dev
```

The Vite server is configured with `host: true` in `vite.config.ts` for local network access.

## Available Scripts

- `npm run dev` - Start local dev server
- `npm run build` - Type-check + production build
- `npm run postbuild` - Generate route-specific HTML metadata files in `dist`
- `npm run generate-routes` - Run route HTML generation manually
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build
- `npm run snap` - Run `react-snap` pre-rendering

## Routing Model

Primary routes:

- `/`
- `/get-started`

Modal routes rendered as overlays on top of home layout:

- `/terms-of-service`
- `/game-support`
- `/updates`
- `/roadmap`
- `/press-kit`

Implementation details live in `src/App.tsx` and `src/components/Layout.tsx`.

## Build Output and Metadata

After `npm run build`, the project runs `scripts/generate-route-html.js` to create route-specific `index.html` files with custom:

- `<title>`
- Open Graph tags
- Twitter card tags
- Description metadata

This supports better sharing previews and SEO per route.

## Project Structure

- `src/components` - shared UI components and modal implementations
- `src/pages` - page-level route components
- `src/consts` - static app content and constants (for example changelog and roadmap)
- `src/store` - Redux store and slices
- `src/lib` - integration setup (for example `wagmi`)
- `src/configs` - endpoint, contract, and link configuration
- `scripts` - build and pre-render helper scripts

## Notes

- WalletConnect project id is optional in code, but required for proper wallet connection behavior in production.
- Static content used by modal routes is centralized in constants files for easier maintenance.
- GitLab build and automatic production deployment setup: [docs/CI_CD.md](docs/CI_CD.md).
