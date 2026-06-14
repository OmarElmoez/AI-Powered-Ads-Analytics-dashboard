# AUTOMATIK Frontend

AUTOMATIK is a React + TypeScript single-page application for ecommerce brands and agencies. It provides an AI-assisted workspace for chat-based analysis, connected data sources, Shopify synchronization, collaboration, brand management, and subscription billing.

## What It Does

- Auth flow for sign up, sign in, password reset, organization setup, and role-based access
- AI chat workspace with platform selection, date ranges, shareable conversations, and response exports
- Metrics and charts for ecommerce performance analysis
- Brand and agency management flows for multi-tenant account structures
- Collaboration invites for brand members and agency team members
- Billing flows, plan selection, and Shopify-backed seat management
- Data source connections for Shopify, Meta, and Google Ads

## Tech Stack

- React 19
- TypeScript
- Vite
- React Router
- TanStack Query
- Zustand
- Tailwind CSS 4
- shadcn/ui and Radix UI primitives
- Playwright for end-to-end testing

## Project Structure

- `src/features` - feature-based application modules
- `src/components` - shared UI and layout components
- `src/routes` - route definitions and access guards
- `src/lib` - API clients, query keys, and utilities
- `tests` - Playwright end-to-end tests
- `specs` - test plans and product notes

## Requirements

- Node.js 20 or newer
- npm
- Access to the backend API and prompt API used by the app

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create or update `.env` in the project root.

3. Start the development server:

```bash
npm run dev
```

Vite will start on the default local port, usually `http://localhost:5173`.

## Environment Variables

The frontend expects these variables:

| Variable | Purpose |
| --- | --- |
| `VITE_API_URL` | Main application API base URL |
| `VITE_API_URL_PROMPT` | Prompt/chat-related API base URL |
| `VITE_FRONT_URL` | Public frontend URL used in redirects |
| `VITE_LD_CLIENT_ID` | LaunchDarkly client-side ID |
| `VITE_PUBLIC_POSTHOG_KEY` | PostHog client key |
| `VITE_PUBLIC_POSTHOG_HOST` | PostHog host URL |
| `DATABASE_URL` | Used by Playwright test helpers |

Example:

```env
VITE_API_URL=https://dev.appapi.tryautomatik.com
VITE_API_URL_PROMPT=https://dev.promptsapi.tryautomatik.com
VITE_FRONT_URL=http://localhost:5173
VITE_LD_CLIENT_ID=your-launchdarkly-client-id
VITE_PUBLIC_POSTHOG_KEY=your-posthog-key
VITE_PUBLIC_POSTHOG_HOST=https://us.i.posthog.com
DATABASE_URL=postgresql://user:pass@host:5432/dbname
```

## Available Scripts

```bash
npm run dev      # Start the Vite dev server
npm run build    # Type-check and create a production build
npm run lint     # Run ESLint
npm run preview  # Preview the production build locally
```

## Testing

Playwright tests live in `tests/`.

Run them with:

```bash
npx playwright test
```

If you want the HTML report:

```bash
npx playwright show-report
```

## Docker

Build and run the app with Docker:

```bash
docker compose up --build
```

The container serves the built app through Nginx.

## Deployment Notes

- The app is configured for environment-based deployments through Bitbucket pipelines.
- The production build is generated with `npm run build`.
- Routing is handled client-side, so the Nginx config must fall back to `index.html`.

## App Overview

The main user experience is centered around:

- a dashboard chat interface for analysis and prompting
- brand selection and data-source awareness
- role-based settings pages for billing, collaborations, brands, and agency team management
- invite and acceptance flows for both brand and agency users

If you are extending the app, keep the feature-based layout intact and add new functionality under the relevant `src/features/<domain>` module.
