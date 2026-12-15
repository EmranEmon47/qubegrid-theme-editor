# QubeGrid Theme Editor

A responsive theme customization workspace for **Ember & Oak Coffee**, a fictional specialty coffee roaster. Edit storefront settings in one panel and see each change immediately in the desktop or mobile preview.

- **GitHub:** [EmranEmon47/qubegrid-theme-editor](https://github.com/EmranEmon47/qubegrid-theme-editor)
- **Live preview:** [qubegrid-theme-editor-umber.vercel.app](https://qubegrid-theme-editor-umber.vercel.app/)

## Technology

- Next.js App Router, React, TypeScript, and Tailwind CSS
- `next/font/google` for Work Sans, Fraunces, DM Sans, and Lora
- React Context and `useReducer` for theme state and undo/redo
- Tailwind utility classes for reusable settings controls, tabs, panels, and product cards
- Versioned browser `localStorage`; there is no backend or API
- Vitest for reducer and storage tests

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Checks and production build

```bash
npm run lint
npm test
npm run typecheck
npm run build
npm start
```

The production build uses Next.js webpack. It downloads the selected font files at build time through `next/font`.

## Architecture

- `src/app` contains the App Router page, font setup, and global editor/storefront styles.
- `src/components/editor` contains the responsive editor shell, settings tabs, and preview mode controls.
- `src/components/settings` contains the five settings panels.
- `src/components/storefront` contains reusable storefront sections and product cards.
- `src/context/ThemeEditorContext.tsx` owns shared theme state and reducer history. `src/hooks` exposes editor actions and image processing.
- `src/data` holds the default theme and eight mock products; `src/types` defines the data contracts.
- `src/utils` validates URLs, derives scoped storefront variables, selects visible products, and loads/saves the versioned local theme record.

The storefront preview uses a 1280 CSS-pixel desktop canvas or a 390 CSS-pixel mobile canvas. CSS container queries control storefront layout within either canvas. Theme palette variables are scoped to the preview, keeping the editor colors independent.

## State and persistence

The provider starts from defaults, reads and validates the versioned localStorage record after mount, and waits for that read before enabling saves. Invalid or unavailable storage falls back safely and displays a status message. Theme edits, section visibility, product selection, and reset are reducer actions. Undo/redo keeps at most 30 snapshots and groups related edits.

Local image uploads are limited to 5 MB, resized to a maximum 1600 pixels on the long edge, and encoded as JPEG data URLs under 1 MB. External image and navigation URLs are restricted to safe HTTP(S) links (with supported local paths for navigation). Preview links are intercepted and stay inside the editor.

## Known limitations

- The storefront uses a fixed mock product catalog and illustrative product imagery; it is not connected to a commerce platform.
- Uploaded images are stored in browser localStorage, so available image storage depends on the browser's quota.

## Included optional features

- Reset confirmation, grouped undo/redo, local image upload preview, and reduced-motion-aware preview transitions.
