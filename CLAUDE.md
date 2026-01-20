# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Leopold UX Design System - A Next.js 16 + React 19 + Tailwind CSS v4 application implementing the Leopold UX Design System from Figma using Untitled UI React components. This project follows a **component-first, Figma-literal workflow** with strict component reuse requirements.

**Key principle**: Always prefer existing components over writing new code. Check `src/components/` before implementing anything.

## Tech Stack

- **Framework**: Next.js 16 (App Router) with Turbopack
- **Language**: TypeScript 5.9 (strict mode)
- **UI Library**: Untitled UI React (React Aria-based components)
- **Styling**: Tailwind CSS v4 with CSS variables defined in `src/styles/theme.css`
- **Icons**: `@untitledui/icons`, `@untitledui/file-icons`
- **Accessibility**: React Aria and React Aria Components
- **Fonts**: Inter (active), Pure Heart & Metropolis (planned - see `src/app/layout.tsx`)

## Common Commands

```bash
# Development (with Turbopack)
npm run dev
bun dev

# Production build
npm run build
npm start

# Format code
npx prettier --write .

# Add missing Untitled UI components
npx untitledui@latest add [component-name]
```

## Architecture

### Directory Structure

```
src/
├── app/                         # Next.js App Router
│   ├── layout.tsx              # Root layout with theme & font config
│   ├── page.tsx                # Homepage (Leupold landing page)
│   └── home-screen.tsx         # Reusable home screen component
├── components/
│   ├── base/                   # Low-level UI primitives
│   │   ├── buttons/            # Button variants, social buttons, app store buttons
│   │   ├── input/              # Input, input groups, labels, hints
│   │   ├── select/             # Select, combobox, multi-select, native select
│   │   ├── tags/               # Tag components with close/checkbox variants
│   │   ├── badges/             # Badge variants and groups
│   │   ├── avatar/             # Avatar with profile photos, company icons
│   │   └── ...                 # checkbox, radio, toggle, slider, textarea, etc.
│   ├── application/            # Complex app components
│   │   ├── app-navigation/     # Sidebar & header navigation
│   │   ├── date-picker/        # Calendar, date pickers, range pickers
│   │   ├── modals/             # Modal dialogs
│   │   ├── pagination/         # Pagination variants
│   │   ├── table/              # Data tables
│   │   └── ...                 # file-upload, loading-indicator, tabs, etc.
│   ├── marketing/              # Marketing-specific components
│   │   ├── header-navigation/  # Marketing headers (LeupoldHeader)
│   │   └── footer/             # Marketing footers
│   ├── foundations/            # Brand assets & design tokens
│   │   ├── logo/               # Brand logos (Leupold, UntitledUI)
│   │   ├── social-icons/       # Social media icons
│   │   ├── payment-icons/      # Payment method icons
│   │   ├── featured-icon/      # Featured icon component
│   │   └── rating-*            # Rating badges and stars
│   └── shared-assets/          # Illustrations, patterns, decorative elements
├── hooks/                      # Reusable React hooks
├── providers/                  # Context providers (theme, router)
├── styles/
│   ├── globals.css             # Global styles import
│   ├── theme.css               # ALL design tokens (colors, spacing, shadows, etc.)
│   └── typography.css          # Typography scale
└── utils/                      # Helper functions (cx for classNames)
```

### Component Organization Philosophy

1. **Base components** (`src/components/base/`): Atomic UI primitives built on React Aria
2. **Application components** (`src/components/application/`): Composed patterns for app UIs
3. **Marketing components** (`src/components/marketing/`): Landing pages, headers, footers
4. **Foundations** (`src/components/foundations/`): Brand-specific assets and tokens
5. **Shared assets** (`src/components/shared-assets/`): Illustrations and decorative elements

### Theme System Architecture

All design tokens live in `src/styles/theme.css` as CSS variables defined in `@theme {}`:

- **Colors**: Comprehensive palette with semantic color system (`--color-brand-*`, `--color-text-*`, `--color-bg-*`, `--color-border-*`)
- **Typography**: Scale from `--text-xs` to `--text-display-2xl` with line heights
- **Spacing**: Uses `--spacing` base unit with calc() for consistency
- **Shadows**: Predefined shadow scales (`--shadow-xs` to `--shadow-3xl`)
- **Radius**: Border radius tokens (`--radius-sm` to `--radius-full`)
- **Dark mode**: All tokens have `.dark-mode` overrides (lines 914-1337)

**Critical**: Never hardcode hex colors. Always use CSS variable references via Tailwind utilities.

### Import Aliases

- `@/` maps to `src/` (e.g., `@/components/base/button`)
- Always use absolute imports with `@/` prefix, never relative paths

## Critical Workflow Rules

### Figma-to-Code Implementation

This project implements designs from the [Leopold UX Design System Figma file](https://www.figma.com/design/7GNaXRpctTdQy4BbJiFBum/Leupold-UX-Design-System). The workflow is defined in `prompts.md`:

**Step 1 - Audit (MANDATORY before writing code)**:
1. Analyze the Figma design
2. List every UI pattern/section
3. Search `src/components/` for matching components
4. Identify brand assets and verify color consistency
5. List any missing components requiring `npx untitledui@latest add [component]`

**Step 2 - Implementation**:
1. Use ONLY existing components from `src/components/`
2. Match Figma spacing, typography, and layout **literally** (no simplification)
3. If a component is 80% similar to what you need, extend it via props/Tailwind rather than creating new HTML
4. For missing Untitled UI components, STOP and tell the user to run the CLI command

### Component Reuse Verification (.cursorrules enforcement)

Before writing ANY JSX:
1. **STOP** and run `ls` on the relevant `src/components/` directory
2. If a component is 80%+ similar, you MUST use and extend it
3. **FORBIDDEN**: Custom SVG icon components if `@untitledui/icons` or `src/components/foundations/` has it
4. If writing >5 lines of raw HTML, STOP and search `src/components/` again

### Brand Consistency Rules

- **Primary assets first**: If Figma exports show logo/icon variations, use the primary brand version everywhere
- Check `src/components/foundations/logo/` before using raw `<img>` tags
- Brand consistency > Figma export accuracy (if colors differ, use the primary brand color)

### Styling Guidelines

1. **Use theme tokens**: Read `src/styles/theme.css` for available CSS variables
2. **Avoid hardcoded colors**: Use Tailwind utilities that reference design tokens
3. **Match Untitled UI patterns**: Follow existing spacing/border-radius conventions
4. **React Server Components default**: Only use `"use client"` for interactivity
5. **Typography**: Use CSS variables for hero fonts (`--font-hero` for Pure Heart when available)

## Component Sync Workflow

This repo syncs components from [untitleduico/react](https://github.com/untitleduico/react) via GitHub Actions:

**How to sync**:
1. Go to Actions tab → "Sync Components from Main Repository"
2. Run workflow with options:
   - **Directories**: `components,hooks,utils,styles` (default)
   - **Sync mode**: `all` (sync everything) or `existing-only` (update existing files only)
3. Workflow creates a PR with commit history and diffs
4. Demo/story files (`*.demo.tsx`, `*.story.tsx`) are automatically excluded

**State tracking**: `.github/last-sync-commit` stores the last synced commit hash for incremental sync reporting.

## Figma Integration

The project is designed to work with Figma MCP for design-to-code translation:

1. Analyze Figma design via Figma MCP
2. Identify required components
3. Check if they exist in `src/components/`
4. Fetch missing components: `npx untitledui@latest add [component-name]`
5. Compose and customize with Tailwind

Common Untitled UI components: `accordion`, `alert`, `breadcrumb`, `calendar`, `card`, `dialog`, `drawer`, `popover`, `sheet`, `skeleton`, `toast`, `toolbar`

## Development Patterns

### React 19 + Next.js 16 Patterns

- Use Server Components by default
- Use `"use client"` only for interactivity (state, effects, event handlers)
- Follow React Aria accessibility patterns
- Leverage Turbopack in dev mode for fast refresh

### TypeScript Configuration

- `strict: true` mode enforced
- `jsx: "react-jsx"` (no need to import React)
- `paths: { "@/*": ["./src/*"] }` for absolute imports
- Target: ES2017

### Styling Best Practices

- Use `cx()` utility from `@/utils/cx` for conditional className merging
- Prefer Tailwind utility classes over custom CSS
- Dark mode: Use `.dark-mode` class (handled by `next-themes` via `@/providers/theme`)
- Responsive: Use Tailwind breakpoints (`md:`, `lg:`, etc.)

## Important Files

- **`.cursorrules`**: JSON config enforcing component reuse and Figma workflow rules
- **`prompts.md`**: Step-by-step Figma implementation workflow
- **`src/app/layout.tsx`**: Root layout with font and theme setup (TODO: custom fonts)
- **`src/app/page.tsx`**: Homepage implementation with LeupoldHeader and Footer
- **`src/styles/theme.css`**: Single source of truth for ALL design tokens
- **`.github/workflows/sync-components.yml`**: Automated component sync from main repo
