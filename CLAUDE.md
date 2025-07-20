# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is the **AI Finance Weekly Design System** - a comprehensive brand guidelines website built with Next.js 15. The project showcases the complete visual identity and design system for AI Finance Weekly (AIFW), a "Signal Detection Intelligence Platform" that provides finance professionals with actionable AI insights.

## Development Commands

```bash
# Development server
pnpm dev        # or npm run dev

# Build for production
pnpm build      # or npm run build

# Start production server
pnpm start      # or npm run start

# Lint code
pnpm lint       # or npm run lint
```

## Architecture & Tech Stack

- **Framework**: Next.js 15 with React 19 and TypeScript
- **Styling**: Tailwind CSS with custom CSS variables for brand colors
- **UI Components**: Built on shadcn/ui components with Radix UI primitives
- **Package Manager**: pnpm (uses pnpm-lock.yaml)
- **Routing**: Next.js App Router (app/ directory)

## Project Structure

```
app/                    # Next.js App Router pages
├── foundations/        # Brand foundation page
├── components/         # Design components page  
├── platforms/          # Platform-specific guidelines
├── content-standards/  # Content and editorial standards
├── implementation/     # Implementation guidelines
├── technical-specs/    # Technical specifications
└── layout.tsx         # Root layout with fonts and navigation

components/             # Reusable React components
├── ui/                # shadcn/ui components
├── navigation.tsx     # Main site navigation
├── signal-bars.tsx    # Brand signal strength indicators
├── signal-wave.tsx    # Brand signal wave element
└── color-swatch.tsx   # Color system components

styles/
└── globals.css        # Global styles with brand color system
```

## Brand System Architecture

The design system is built around AIFW's "Signal Detection" concept with a sophisticated color and typography system:

### Custom Brand Colors (CSS Variables)
- **Primary**: ink-black, signal-red, authority-navy
- **Editorial**: newsprint-cream, paper-white  
- **Data Intelligence**: data-white, data-gray, grid-gray, terminal-black
- **Supporting**: market-amber, steel-gray, shadow-gray, noise-gray, signal-green

### Typography System
- **Display Font**: Playfair Display (var(--font-display))
- **Headlines**: Source Serif 4 (var(--font-headline)) 
- **Body Text**: GT America (var(--font-body))
- **Monospace**: JetBrains Mono (var(--font-mono))

### Custom Brand Components
- `SignalBars`: Interactive signal strength indicators
- `SignalWave`: Brand signal wave graphics
- `ColorSwatch`: Color system documentation
- Various CSS classes for brand-specific styling (terminal-aesthetic, intel-badge, etc.)

## Configuration Files

- `components.json`: shadcn/ui configuration with custom aliases
- `tailwind.config.ts`: Extended with brand colors and typography
- `next.config.mjs`: Next.js configuration
- `tsconfig.json`: TypeScript configuration

## Key Design Patterns

1. **Route Structure**: Each main section has its own app/ subdirectory
2. **Brand Consistency**: All components use CSS custom properties for colors
3. **Component Architecture**: Custom brand components combine with shadcn/ui base components
4. **Typography Hierarchy**: Specific font families mapped to semantic usage
5. **Signal Theme**: Visual metaphors around signal detection, noise filtering, and intelligence

This is a design system showcase rather than a traditional web application - focus on maintaining brand consistency and visual polish when making changes.