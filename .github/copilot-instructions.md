# Copilot Instructions for LightStudios

## Project Overview
**LightStudios** is a Next.js 16 landing page application using React 19 with a modern, accessible UI component library. The project focuses on clean design, performance optimization, and motion animations.

**Tech Stack:**
- Next.js 16.1.1 (App Router)
- React 19.2.3
- TypeScript 5
- Tailwind CSS 4 (with @tailwindcss/postcss)
- Motion animations (framer-motion alternative)
- shadcn/ui components (Radix UI primitives)

## Architecture & Key Patterns

### Component Structure
- **`components/ui/`**: Reusable UI primitives using shadcn/ui pattern with CVA (class-variance-authority)
  - Components use `cn()` utility from `@/lib/utils` to merge Tailwind classes intelligently
  - All UI components are client-side with Radix UI primitives for accessibility
  - Example: [button.tsx](components/ui/button.tsx) demonstrates variant-based styling with CVA

- **`app/`**: Next.js App Router pages (all are "use client" for interactivity)
  - [page.tsx](app/page.tsx) is the marketing landing page with motion animations and icons from lucide-react
  - Page components use motion library for animations, not framer-motion directly

### Path Aliases
TypeScript paths configured for clean imports:
- `@/*` → root directory (includes `components/`, `lib/`, `app/`)
- Use `@/components/ui/button` instead of relative paths

### Styling Approach
- **Tailwind CSS 4**: Core styling engine with CSS variables for theming
- **CVA (class-variance-authority)**: Define component variants (button sizes/styles)
- **tailwind-merge + clsx**: `cn()` utility prevents Tailwind class conflicts
- **Semantic slots**: Components use `data-slot` attributes for targeting in container queries

## Developer Workflows

### Quick Start
```bash
npm run dev        # Start dev server on http://localhost:3000
npm run build      # Production build
npm run start      # Start production server
npm run lint       # Run ESLint
```

### Adding New Components
1. Create component file in `components/ui/` (e.g., `components/ui/dialog.tsx`)
2. Use shadcn/ui patterns: Radix primitives + CVA for variants
3. Export from component, then use `cn()` to merge passed `className` props
4. Reference: [card.tsx](components/ui/card.tsx) and [button.tsx](components/ui/button.tsx)

### ESLint Configuration
- Uses Next.js ESLint config (core-web-vitals + TypeScript)
- Runs with `eslint` command (configured in [eslint.config.mjs](eslint.config.mjs))
- Ignores: `.next/`, `out/`, `build/`, `next-env.d.ts`

## Project-Specific Conventions

### Naming & File Organization
- UI components are lowercase with dash separators in folder names (`ui/button.tsx`)
- Component export names are PascalCase (`Button`, `Card`, `CardHeader`)
- Use `data-slot` attributes for CSS targeting instead of arbitrary class names

### Animation Library
- Uses **Motion** library (not framer-motion directly) from npm package `motion`
- See [page.tsx](app/page.tsx#L1) for import pattern: `import { motion } from "framer-motion"`
- Motion wrapper components enable smooth transitions and entrance animations

### Typography & Icons
- Icons from **lucide-react**: Clean, consistent icon library
- Fonts: Geist (sans) + Geist Mono (code), both from `next/font/google`
- Tailwind typography utilities manage font sizes and weights

### Design System
- **Colors**: Neutral base with accent colors (emerald-600 visible in logo)
- **Spacing**: Gap-2, px-4, py-3, py-6 patterns for consistent rhythm
- **Shadows**: shadow-sm, shadow-xs for subtle depth
- **Borders**: 1px borders with neutral colors

## Integration Points

### External Dependencies
- **Radix UI** (`@radix-ui/react-slot`): Provides accessible component primitives
- **lucide-react**: Icon library (24x24 by default, use size classes to customize)
- **Motion**: Animation framework (imported from "framer-motion" in code)
- **tailwind-merge & clsx**: Class merging to prevent conflicts in composed components

### TypeScript Configuration
- Strict mode enabled (`strict: true`)
- Target: ES2017
- Path aliases: `@/*` maps to root
- Next.js plugins included for proper type inference
- See [tsconfig.json](tsconfig.json) for full configuration

## Important Notes for AI Agents

1. **Client Components**: All interactive pages/components use `"use client"` directive
2. **Component Reusability**: Before creating new UI, check if similar component exists in `components/ui/`
3. **Tailwind First**: Prefer utility-first Tailwind classes over custom CSS
4. **Accessibility**: Radix UI primitives handle ARIA; don't override without reason
5. **No Custom CSS**: Global styles in [app/globals.css](app/globals.css); avoid inline `<style>` tags
