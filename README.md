# Landing Pages Templates

Build a complete landing page in five guided steps: choose a business type, a visual style and a layout, upload your images, and check the result in a live preview.

The project mixes MUI shell/wizard structure with `auralith-ui` components in key interaction points.

## What this app does

- Provides a 5-step flow to configure a landing page:
  1. business type
  2. visual style
  3. layout
  4. images/content
  5. preview
- Supports multiple business presets and visual directions.
- Lets users upload hero, logo, gallery, and product images.
- Renders a complete interactive preview with project cards, modal details, and contact form.
- Offers light/dark mode.

## Current UI integration

The project now uses `auralith-ui` for:

- action buttons (start/next/cta flows)
- section labels and tags
- form fields in preview (`Input`, `Textarea`)

MUI remains intentionally used for wizard shell, dialogs, app bar, and structural layout.

## Stack

- React 19 + TypeScript
- Vite
- Material UI (MUI 7)
- [`auralith-ui`](https://www.npmjs.com/package/auralith-ui)

## Setup

```bash
npm install
npm run dev
```

`auralith-ui` styles are loaded in `src/main.tsx`:

```ts
import 'auralith-ui/styles.css'
```

## Scripts

```bash
# run dev server
npm run dev

# production build
npm run build

# lint checks
npm run lint

# preview build output
npm run preview
```

## Project structure

```text
src/
  App.tsx
  main.tsx
  components/
    LandingBuilder/
      LandingBuilder.tsx
      LandingBuilderContext.tsx
      LandingDemo.tsx
      LandingPreview.tsx
      steps/
        StepTipoNegocio.tsx
        StepEstiloVisual.tsx
        StepLayout.tsx
        StepImagens.tsx
```

## Notes

- Build currently warns about chunk size (>500kb), but build succeeds.
- ESLint currently has one warning in `LandingBuilderContext.tsx` (`react-refresh/only-export-components`).
