# AGENTS

## Repo shape
- Single-package React + TypeScript + Vite app.
- Main feature is the wizard builder under `src/components/LandingBuilder/*`.
- Core flow files: `LandingDemo.tsx` (entry UI), `LandingBuilder.tsx` (steps), `LandingPreview.tsx` (full rendered preview).

## Current UI stack split (important)
- MUI remains the structural shell (dialogs, grid/layout, app bar, icon buttons).
- `auralith-ui` is now used for key interaction pieces (buttons, section labels, tags, input/textarea fields).
- `auralith-ui` styles must stay imported in `src/main.tsx` (`import 'auralith-ui/styles.css'`).

## Commands
- `npm run dev`
- `npm run lint`
- `npm run build`
- `npm run preview`

## Known lint reality
- Lint currently reports one existing warning in `LandingBuilderContext.tsx` (`react-refresh/only-export-components`).
- Treat that warning as pre-existing unless the task is explicitly to refactor context exports.

## Editing guidance specific to this repo
- In preview/service/project cards, keep cards as full-height flex containers so full card area remains clickable.
- For wrapped chips/tags, prefer `display:flex + flexWrap + gap`; avoid per-chip bottom margins that can overlap on line breaks.
- For critical CTA sizes in builder/demo, inline `style` values are currently used for reliable height/width consistency.

## Practical verification order
- For builder UI changes: `npm run lint` -> `npm run build`.

## Documentation policy (Context7 first)
- For library/framework documentation, query Context7 first.
- If Context7 is missing or outdated for the topic, then use official web docs.
- After relying on non-Context7 docs, note a Context7 coverage gap for future update.
