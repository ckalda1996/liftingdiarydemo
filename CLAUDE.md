# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build and Development Commands

```bash
npm run dev      # Start development server
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Architecture

This is a Next.js 16 application using the App Router (`src/app/`).

**Tech Stack:**
- Next.js 16 with App Router
- React 19
- TypeScript 5 (strict mode)
- Tailwind CSS 4
- Clerk authentication (`@clerk/nextjs`)

**Path Aliases:** Use `@/*` for imports from `src/*` (e.g., `import { foo } from '@/lib/utils'`).

**Styling:** Tailwind CSS with CSS variables defined in `src/app/globals.css`. Dark mode supported via `prefers-color-scheme`.

## Authentication

Clerk is configured for authentication:
- Middleware: `src/middleware.ts` uses `clerkMiddleware()` from `@clerk/nextjs/server`
- Provider: `<ClerkProvider>` wraps the app in `src/app/layout.tsx`
- Components: `<SignInButton>`, `<SignUpButton>`, `<UserButton>`, `<SignedIn>`, `<SignedOut>` from `@clerk/nextjs`
- Server-side auth: Use `auth()` from `@clerk/nextjs/server` (async/await required)

## Database

PostgreSQL hosted on Neon with Drizzle ORM:
- Schema: `src/db/schema.ts` (workouts, exercises, sets tables)
- DB client: `src/db/index.ts`
- Migrations: `drizzle/` folder, run `npx drizzle-kit generate` and `npx drizzle-kit migrate`

## Project Status

Early-stage demo project ("liftingdiarydemo"). No testing framework configured yet.
