# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**air-tect** is a landing page application built with Payload CMS v3 (Next.js 15 App Router built-in), PostgreSQL (Neon), TailwindCSS v4, and shadcn/ui. It supports Arabic (RTL) and English (LTR) localization with dark/light theme modes.

## Commands

```bash
pnpm dev                     # Start dev server (port 3000)
pnpm build                   # Production build (+ postbuild sitemap)
pnpm start                   # Start production server
pnpm lint                    # ESLint via next lint
pnpm lint:fix                # Auto-fix lint issues
npx tsc --noEmit             # Type check
pnpm generate:types          # Regenerate payload-types.ts (REQUIRED after schema changes)
pnpm generate:importmap      # Regenerate admin importMap (after adding/modifying admin components)
pnpm payload migrate:create  # Create a new DB migration
pnpm payload migrate         # Run pending migrations
pnpm test:int                # Vitest integration tests (tests/int/**/*.int.spec.ts)
pnpm test:e2e                # Playwright e2e tests (tests/e2e/)
```

## Architecture

### Dual Route Groups
- `src/app/(frontend)/` — public website routes with `[locale]` dynamic segment for AR/EN
- `src/app/(payload)/` — Payload admin panel (`/admin`) and API (`/api/...`)

### Tech Stack
- **CMS**: Payload CMS 3.76.1 with Lexical rich text editor
- **Framework**: Next.js 15 (App Router, React 19, Server Components)
- **Database**: PostgreSQL via `@payloadcms/db-postgres` (Neon hosted)
- **Styling**: TailwindCSS v4 + shadcn/ui (slate base, CSS variables)
- **Package manager**: pnpm (v9 or v10)
- **Node**: `^18.20.2 || >=20.9.0`

### Localization
- Payload CMS built-in localization with `ar` (default, RTL) and `en` (LTR)
- All CMS content fields are localized
- `[locale]` route segment handles language switching
- Direction set via `dir="rtl"` / `dir="ltr"` on `<html>`

### Key Patterns
- **Payload Local API** in Server Components — no HTTP requests needed: `const payload = await getPayload({ config })`
- **Globals** for site-wide content (Header, Footer, LandingPage)
- **Collections** for repeatable content (Media, Users)
- **Path aliases**: `@/*` → `./src/*`, `@payload-config` → `./src/payload.config.ts`
- **shadcn/ui utils**: `cn()` from `@/utilities/ui` (clsx + tailwind-merge)

### Security Rules
- When passing `user` to Local API, ALWAYS set `overrideAccess: false`
- In hooks, ALWAYS pass `req` to nested operations for transaction safety
- Use `context` flags to prevent infinite hook loops

## Code Style
- Prettier: single quotes, no semicolons, trailing commas, 100 char width
- ESLint: `next/core-web-vitals` + `next/typescript`
- 2-space indentation, LF line endings, ESM (`"type": "module"`)
- Unused vars prefixed with `_` are allowed

## Reference
- `AGENTS.md` — comprehensive Payload CMS development rules with code examples
- `.cursor/rules/` — 13 detailed Payload CMS reference files for AI agents
