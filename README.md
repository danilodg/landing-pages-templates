# Landing Pages Templates

Interactive landing page builder with guided steps, live preview, and premium visual direction.

## Stack

- React 19 + TypeScript
- Vite
- Material UI (wizard, layout, shell)
- `auralith-ui` (buttons, labels, tags, form fields)

## What it does

- Guided flow in 5 steps: business, style, layout, assets, preview
- Multiple business presets and visual styles
- Dark/light mode switch
- Live preview with project cards, modal details, and contact section
- Upload support for hero/logo/gallery/product images

## Install and run

```bash
npm install
npm run dev
```

## Scripts

```bash
npm run dev
npm run build
npm run lint
npm run preview
```

## Main structure

```text
src/components/LandingBuilder/
  LandingBuilder.tsx
  LandingBuilderContext.tsx
  LandingDemo.tsx
  LandingPreview.tsx
  steps/
```

## Notes

- Auralith styles are loaded in `src/main.tsx` via `import 'auralith-ui/styles.css'`.
- Some shell elements still use MUI intentionally; interactive CTAs and form controls already use `auralith-ui`.
