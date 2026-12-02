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
- [ ] T2 Scaffold Astro + TS, port sections to components, keep SCSS, port EN/ES + theme + scrollspy + AOS behavior.
- [ ] T3 Visual parity check against the baseline; fix differences.
- [ ] T4 Tests (unit for i18n/theme logic, e2e for language/theme switch and no console errors) and README.

## Acceptance criteria
- `npm run check`, `npm test`, `npm run test:e2e`, `npm run build` pass.
- Screenshots match the baseline in all captured views.

## Progress
- 2026-12-02: cloned, branch created, repo-local identity set to the personal GitHub noreply address.
- 2026-12-02 T1: original built with webpack 5 on Node 22 after two temporary `--no-save` installs (`html-webpack-plugin@5`, because 4.x needs `webpack/lib/LoaderTargetPlugin`; `@babel/runtime`, needed by `react-scrollspy`). Sources unchanged. Served `build/` with `python3 -m http.server 4500`, captured 8 full-page views (1366x900 and 390x844, EN/ES, dark/less-dark-theme) with Playwright + system Chrome into `/tmp/claude-1000/portfolio/baseline/`. Original console: no errors, warnings, failed requests or HTTP >= 400.
