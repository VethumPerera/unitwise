# UnitWise

![CI](https://github.com/VethumPerera/unitwise/actions/workflows/ci.yml/badge.svg)

A small web app that works out your Sri Lanka electricity bill before it comes. Type in your units for the month and it shows how each tariff block is charged, warns you when you are close to a price jump, and plots the bill against units so you can see where the jumps are.

**Live demo:** coming soon

<!-- Add screenshots after deploying: docs/screenshot-dark.png and docs/screenshot-light.png -->

## Features

- Bill broken down by tariff block, with the fixed charge
- Warning when you are within 10 units of a tariff cliff (30, 60, 90, 120, 180), or just past one
- Bill vs units chart with the cliffs marked
- Appliance planner: add watts, hours a day and days a month, and it fills in your units and shows which appliance costs the most
- Shareable links (`?u=140`), and it remembers your last input
- Dark and light themes

## Tariff

Uses the PUCSL domestic tariff effective 11 May 2026. All the rates live in `src/lib/tariff.ts`, so when the tariff changes that is the only file to update. The numbers are an estimate and leave out taxes and other adjustments.

## Tech stack

- React 19 and TypeScript
- Vite
- Vitest for tests
- Oxlint
- Plain CSS with OKLCH colour tokens, Geist and Instrument Serif fonts
- GitHub Actions running lint, tests and build on every push and PR

## Run it locally

```bash
npm install
npm run dev
```

Other scripts:

```bash
npm test        # run the tests
npm run lint    # lint
npm run build   # type check and build
```

## Project layout

```
src/
  lib/          bill maths, tariff data, appliance and URL helpers (with tests)
  components/   UI pieces: units input, bill card, threshold note, chart, planner
  App.tsx       page layout
```

## Author

Vethum Perera · [GitHub](https://github.com/VethumPerera)
