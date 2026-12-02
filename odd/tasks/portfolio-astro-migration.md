# Portfolio: migrate React + webpack to Astro

Locator: `odd/tasks/portfolio-astro-migration.md` (repo `/home/gaiden/Portfolio-React`, branch `feat/astro-migration`)
Engram mirror: `odd/portfolio-astro-migration/tasks` (PENDING: engram writes unavailable in this session)

## Objective
Rebuild the personal portfolio (React 17 + webpack + SCSS, AOS animations, scrollspy menu, EN/ES via React context, light/dark theme) as an Astro + strict TypeScript static site that looks and behaves the same.

## Constraints
- Pixel-level visual parity with the original build (the live site is down: padronjose.com returns 526, so the reference is the original project built locally).
- Same content, same sections, same EN/ES and theme behavior (including localStorage keys `lang` and `color-theme`).
- Static output, no server. Keep `CNAME` (padronjose.com).
- Heavy commands through `heavy`. No push unless the user asks.

## Tasks
- [x] T1 Build the original locally and capture baseline screenshots (desktop/mobile, EN/ES, both themes). Route: delegated writer (single bounded writer for the whole feature).
- [x] T2 Scaffold Astro + TS, port sections to components, keep SCSS, port EN/ES + theme + scrollspy + AOS behavior.
  - [x] T2a (scope addition from the user) Centralize assets: the 120 images/icons the site loaded from raw.githubusercontent.com (`padronjosef/Portfolio-Assets`, `padronjosef/Icon-Portfolio-react`) are downloaded with curl into `public/assets/` (`stack/`, `social/`, `blog/`, `code/`, `courses/`, `designs/`, `ui/`, top-level icons) and referenced locally. A test that fails on any remaining raw.githubusercontent.com URL in `src/` or `dist/` lands with T4.
- [x] T3 Visual parity check against the baseline; fix differences.
- [x] T4 Tests (unit for i18n/theme logic, e2e for language/theme switch and no console errors) and README.

## Acceptance criteria
- `npm run check`, `npm test`, `npm run test:e2e`, `npm run build` pass.
- Screenshots match the baseline in all captured views.

## Progress
- 2026-12-02: cloned, branch created, repo-local identity set to the personal GitHub noreply address.
- 2026-12-02 T1: original built with webpack 5 on Node 22 after two temporary `--no-save` installs (`html-webpack-plugin@5`, because 4.x needs `webpack/lib/LoaderTargetPlugin`; `@babel/runtime`, needed by `react-scrollspy`). Sources unchanged. Served `build/` with `python3 -m http.server 4500`, captured 8 full-page views (1366x900 and 390x844, EN/ES, dark/less-dark-theme) with Playwright + system Chrome into `/tmp/claude-1000/portfolio/baseline/`. Original console: no errors, warnings, failed requests or HTTP >= 400.
- 2026-12-02 T2: Astro 7.4 + strict TS, no React. Webpack/babel/eslint and React removed. Sections ported to `.astro` components with the same markup and class names; SCSS moved to `src/styles/` and loaded through one `index.scss` that keeps the original webpack CSS order (Sass `@import` replaced by `@use`, per-file `variables.scss` imports dropped since they only duplicated `:root` rules, unused Poppins `@import` dropped). EN/ES in typed `src/i18n/` (`satisfies Dictionary`). One URL: English is rendered, Spanish ships in a `<template>`; an inline fail-open script swaps before first paint and `src/scripts/app.ts` swaps on click (same `lang` key, default `en`; same `color-theme` key, default `dark`, `data-color-theme` on `<html>`). react-scrollspy replaced by `src/lib/scrollspy.ts` (IntersectionObserver, same -100px offset and bottom rule). AOS kept with the same attributes. Spinner dropped (it was only the lazy-chunk fallback). Lists (blog 3/all-but-last, studies 14/9) use CSS media queries plus data attributes. Deploy: `gh-pages -d dist --nojekyll` after copying CNAME.
- 2026-12-02 T3: 8 full-page views (desktop 1366x900 / mobile 390x844 x EN/ES x dark/light) of `astro build` + `astro preview` vs the original: identical heights and `compare -metric AE` = 0 px in all 8 (`/tmp/claude-1000/portfolio/{baseline,astro}/`). The capture neutralizes the body fade-in (`animation-duration: 0s`), since pausing it mid-way gave timing-dependent false diffs. 13 interaction states (experience tab, stack card, portfolio UI/Assets, blog and studies "View all", search hit and 404, language and theme toggle, mobile menu open and link click) also AE = 0, except `about-after-es` (9172 px): the original keeps showing the English job description after switching to Spanish (stale React state); the port shows the Spanish text. Fixed: Chrome can fire a media-query `change` without a real flip, which collapsed the lists; the reset now runs only when desktop/mobile really changes, like the React state.
- 2026-12-02 T4: Vitest (24 tests: i18n shape/keys/defaults and local asset files, theme, scrollspy `pickActive`/root margin, list helpers, no raw.githubusercontent.com in `src/` and `dist/`; the asset test was seen failing on a planted URL before removal). Playwright (8 tests, system Chrome, `astro preview --ignore-lock` on a free port after a build): default EN/dark, ES persisted across reload, theme persisted, menu highlight per section and bottom rule, interactive sections, mobile menu, full-page scroll with no console errors/warnings/page errors/broken images/remote GitHub requests, and no raw URL in `dist/`. README rewritten. Verification: `npm run check` 0/0/0, `npm test` 24 passed, `npm run build` no warnings, `npm run test:e2e` 8 passed, parity AE = 0 in all 8 views.

## Next step
Human decisions: push the branch and open the PR, then `npm run deploy` when ready.

## Commits
- T1: `1ba86bb` docs(odd): record original build baseline for the Astro migration
- T2 (+T2a assets): `a15b3a0` feat: port the portfolio from React and webpack to Astro with TypeScript
- T3: `6981caf` fix: reset the lists only when the desktop layout really changes
- T4: `f96e9af` test: cover i18n, theme, scrollspy and the site end to end; update README
