# Server Dashboard (Vite + React + Tailwind)

A clean server-inventory dashboard with a blue theme inspired by the provided design. No external UI kit required – includes light shadcn-style primitives.

## Quick start

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Tech
- Vite + React + TypeScript
- Tailwind (configured)
- Lightweight UI primitives in `src/components/ui`

## Customize
- Edit sample data: `src/data/servers.json`
- Components: `src/components/*`
- Colors: `tailwind.config.js` (`brand` palette) and `:root` in `src/index.css`

## Notes
- This repo avoids the shadcn generator so it runs out-of-the-box. If you prefer full shadcn/ui, you can replace the primitives and keep the same imports.
