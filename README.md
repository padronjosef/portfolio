# My personal portfolio :briefcase:

This project shows my experience, featured projects, studies and articles, and lists all my contact methods. It is live at [padronjose.com](https://padronjose.com).

## Stack

- [Astro](https://astro.build) 7 with strict TypeScript, static output, no UI framework.
- Sass for the styles (`src/styles/`), with the same class names, variables, animations and breakpoints as the original React version.
- [AOS](https://github.com/michalsnik/aos) for the scroll animations.
- Vitest for unit tests and Playwright (system Chrome) for end-to-end tests.
- Cloudflare Workers (static assets) for hosting, configured in `wrangler.jsonc`.

Every image and icon lives in `public/assets/`; the site does not load assets from other hosts (only the Google Fonts stylesheets).

## Scripts

Requires Node 22.23.4 or newer.

| Command | What it does |
| --- | --- |
| `npm install` | Installs the dependencies. |
| `npm run dev` | Starts the development server. |
| `npm run build` | Builds the static site into `dist/`. |
| `npm run preview` | Serves `dist/` locally. |
| `npm run check` | Type-checks the project with `astro check`. |
| `npm test` | Runs the Vitest unit tests. |
| `npm run test:e2e` | Builds the site, serves it with `astro preview` on a free port and runs the Playwright tests with the Chrome installed on the system. |

## How language and theme work

The page has one URL. English is rendered in the HTML and Spanish ships in a `<template>` on the same page; the content of both languages lives in `src/i18n/` (`en.ts`, `es.ts`), typed by `Dictionary` so a missing key fails `npm run check`.

- **Language**: stored in `localStorage` under `lang` (`en` by default). A small inline script swaps in the Spanish markup before the first paint when `es` is stored; the flag button in the header toggles it later. If storage or the script fails, the English page stays.
- **Theme**: stored in `localStorage` under `color-theme` (`dark` by default, `less-dark-theme` for the light one) and applied as `data-color-theme` on `<html>` by an inline script in `<head>`, so there is no flash of the wrong theme. The moon/sun icon in the header toggles it.
- **Menu highlighting**: `src/lib/scrollspy.ts` uses an IntersectionObserver to mark the menu item of the section in view.
- **Client behavior** (burger menu, tabs, "View all" lists, certificate search): `src/scripts/app.ts`.

## Deploy

The site is deployed on Cloudflare Workers (static assets) from GitHub:

- Every push to `main` triggers a build on Cloudflare (`npm run build`) followed by `npx wrangler deploy`, which publishes `dist/` as configured in `wrangler.jsonc`.
- Node version is pinned in `.node-version`.
- The custom domain `padronjose.com` is attached to the Worker in the Cloudflare dashboard (Settings → Domains & Routes).

If you fork it, change `site` in `astro.config.mjs`, `homepage` in `package.json` and `name` in `wrangler.jsonc`.

#### Feel free to fork it :)

Made with :heart: by [@padronjosef](https://github.com/padronjosef)
