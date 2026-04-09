# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Artifacts

### Galaxy Dental Clinic Website (`artifacts/galaxy-dental`)
- **Type**: React + Vite (presentation-only, no backend)
- **Preview path**: `/`
- **Description**: High-converting patient acquisition website for Galaxy Dental Clinic and Implant Centre, Udaipur
- **Tech**: React 18, Tailwind CSS, Framer Motion, Lucide React icons
- **Fonts**: Playfair Display (headings), Inter (body)
- **Navigation**: Tab-based (useState) with 4 views: Home, Services, Doctor, Contact
- **Features**: WhatsApp booking integration, click-to-call, Google Maps embed, FAQ accordion, testimonials, before/after slider, count-up animations, floating WhatsApp button, mobile sticky CTA bar
- **SEO**: JSON-LD schema, OG tags, meta description

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
