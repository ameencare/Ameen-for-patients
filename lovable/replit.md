# Ameen - Physiotherapy Landing Page

## Project Overview
A React/TypeScript landing page for "Ameen" (أمين), a physiotherapy service focused on post-stroke rehabilitation. The site is in Arabic (RTL) and targets patients in Saudi Arabia.

## Architecture
- **Frontend only**: Pure React + Vite SPA — no backend or database
- **Routing**: React Router v6 (BrowserRouter)
- **Styling**: Tailwind CSS v3 with shadcn/ui components
- **State/Data**: TanStack React Query (no server data fetching currently)
- **Forms**: React Hook Form + Zod validation
- **Animations**: Framer Motion

## Project Structure
```
src/
  App.tsx              # Root component with routing
  main.tsx             # Entry point
  pages/
    Index.tsx          # Home page
    NotFound.tsx       # 404 page
  components/          # Page sections & shared components
    Navbar.tsx
    HeroSection.tsx
    CTASection.tsx
    FAQSection.tsx
    HomeRehabSection.tsx
    PhysiotherapyRoleSection.tsx
    StrokeDefinitionSection.tsx
    TrustSection.tsx
    WhatsAppButton.tsx
    ProgressBar.tsx
    NavLink.tsx
    ui/                # shadcn/ui component library
```

## Key Configuration
- **Dev server**: Vite on port 5000 (required for Replit webview)
- **Host**: 0.0.0.0 with `allowedHosts: true` for Replit proxy compatibility
- **Path alias**: `@` maps to `./src`

## Running the Project
```bash
npm run dev    # Start dev server on port 5000
npm run build  # Build for production to ./dist
```

## Migration Notes
- Migrated from Lovable to Replit (April 2026)
- Removed `lovable-tagger` plugin from vite.config.ts (Lovable-specific)
- Updated Vite server config: host `0.0.0.0`, port `5000`, `allowedHosts: true`
