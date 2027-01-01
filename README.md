# AutoDeutsche

Automotive service website with nested routes, diagnostics and vehicle-specific booking fields.

[Live demo](https://zhusupekova.github.io/AutoDeutsche/) · [Portfolio](https://sezim-zhusupekova.ai.studio/) · [Browser test](tests/preview.test.mjs) · [CI](https://github.com/zhusupekova/autodeutsche-service/actions/workflows/verify.yml)

![AutoDeutsche — portfolio preview](docs/preview.webp)

## Walkthrough

Choose a service and inspect the vehicle details in the booking form. The router supports normal paths and a hash mode for static hosting. Branded images are replaced with local illustrations in this source edition.

## Where to start

| Source | What to look for |
| --- | --- |
| [`src/routes.ts`](src/routes.ts) | Link construction and route parsing |
| [`src/components/ContactPage.tsx`](src/components/ContactPage.tsx) | Vehicle form and booking summary |

## Run locally

Use Node.js 22.13+ and npm.

```sh
npm ci
npm run dev
```

## Verify

The smoke test opens the local app in Chrome at 1280 and 390 CSS pixels. It blocks external requests and checks the main interface and uncaught browser errors.

```sh
npm run typecheck
npm run build
npm test
```

---

Portfolio edition by [Sezim Zhusupekova](https://github.com/zhusupekova). Demo content and sample interactions only. Brand names belong to their respective owners.
