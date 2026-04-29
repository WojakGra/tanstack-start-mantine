# TanStack Start + Mantine + Tailwind Template

Starter template for TanStack Start with:

- React 19 + TypeScript
- TanStack Router (file-based routing)
- Mantine UI
- Tailwind CSS v4
- Vitest + Testing Library

## Quick start

```bash
npm install
npm run dev
```

App starts on `http://localhost:3000`.

## Scripts

```bash
npm run dev      # local dev server
npm run build    # production build
npm run preview  # preview production build
npm run test     # run unit tests
npm run lint     # run eslint
npm run format   # check prettier formatting
npm run check    # write prettier + auto-fix eslint
```

## Project structure

- `src/routes/__root.tsx` - root document, providers, global shell
- `src/routes/index.tsx` - starter home page
- `src/router.tsx` - router factory and defaults
- `src/utils/mantineTheme.ts` - Mantine theme overrides
- `src/styles.css` - global CSS + Tailwind import

## Styling strategy (Mantine + Tailwind)

Both tools stay enabled on purpose.

- Use **Mantine** for components, tokens, theme, layout primitives.
- Use **Tailwind utilities** for quick spacing/visibility tweaks and utility-only wrappers.
- Keep `@mantine/core/styles.css` import in root route.
- Keep `@import 'tailwindcss';` in `src/styles.css`.

## First things to customize

1. Edit brand/theme in `src/utils/mantineTheme.ts`.
2. Replace starter content in `src/routes/index.tsx`.
3. Update `<title>` and meta tags in `src/routes/__root.tsx`.
4. Add your first route in `src/routes/`.

## Quality gate

Before push:

```bash
npm run lint
npm run test
npm run build
```

## Learn more

- [TanStack Start docs](https://tanstack.com/start)
- [TanStack Router docs](https://tanstack.com/router/latest)
- [Mantine docs](https://mantine.dev/)
- [Tailwind docs](https://tailwindcss.com/)
