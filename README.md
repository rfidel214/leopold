# Leopold UX Design System

A Next.js 16 + React 19 + Tailwind CSS v4 application built with [Untitled UI React](https://www.untitledui.com/react) components. This project implements the Leopold UX Design System from Figma using a component-first workflow.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript 5.9
- **UI Library:** Untitled UI React (React Aria-based)
- **Styling:** Tailwind CSS v4 with CSS variables
- **Icons:** `@untitledui/icons`, `@untitledui/file-icons`
- **Accessibility:** React Aria and React Aria Components

## Project Structure

```
src/
├── app/                    # Next.js App Router routes
├── components/
│   ├── base/               # Low-level UI primitives (input, tags, toggle, tooltip)
│   ├── foundations/        # Brand assets (logo, social icons, rating components)
│   └── shared-assets/      # Illustrations, background patterns, decorative elements
├── hooks/                  # Reusable React hooks
├── providers/              # Context providers (theme, router)
├── styles/                 # Global CSS, theme tokens, typography
└── utils/                  # Helper functions
```

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- npm, yarn, pnpm, or bun

### Installation

```bash
npm install
# or
bun install
```

### Development

```bash
npm run dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Build

```bash
npm run build
npm start
```

## Figma Integration

This project is designed to work with the [Leopold UX Design System](https://www.figma.com/design/7GNaXRpctTdQy4BbJiFBum/Leupold-UX-Design-System) in Figma. Use the Figma MCP to translate designs into code.

### Adding Missing Components

Before implementing a component from scratch, check if it exists in Untitled UI:

```bash
npx untitledui@latest add [component-name]
```

Common components: `accordion`, `alert`, `breadcrumb`, `calendar`, `card`, `dialog`, `drawer`, `popover`, `sheet`, `skeleton`, `toast`, `toolbar`

### Workflow

1. Analyze the Figma design via Figma MCP
2. Identify required Untitled UI components
3. Check if they exist locally in `src/components/`
4. If missing, fetch with `npx untitledui@latest add [component-name]`
5. Compose and customize with Tailwind classes

See `prompts.md` for detailed Figma-to-code workflow prompts.

## Styling Guidelines

- Theme tokens are defined in `src/styles/theme.css` using CSS variables
- Use Tailwind utility classes that reference the design system
- Avoid hardcoded hex colors; use the existing color tokens
- Typography scale is defined in `src/styles/typography.css`

## AI-Assisted Development

This project includes `.cursorrules` configuration for AI coding assistants. It enforces:

- Prefer existing components over raw HTML/CSS
- Use absolute imports with `@/` path aliases
- Follow TypeScript strict mode conventions
- Compose from Untitled UI components rather than building from scratch

## Resources

- [Untitled UI React Docs](https://www.untitledui.com/react/docs/introduction)
- [Untitled UI Figma](https://www.untitledui.com/figma)
- [Untitled UI Icons](https://www.untitledui.com/react/resources/icons)
- [React Aria Documentation](https://react-spectrum.adobe.com/react-aria/)

## License

This project uses Untitled UI React open-source components licensed under MIT. See the [Untitled UI license agreement](https://www.untitledui.com/license) for PRO components.
