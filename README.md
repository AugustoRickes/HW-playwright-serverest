[![Badge Augusto Rickes](https://img.shields.io/badge/Augusto_Rickes-blue)](https://github.com/AugustoRickes)

[![Badge Playwright](https://img.shields.io/badge/Doc-Playwright-blue)](https://playwright.dev/)
[![Badge ServeRest](https://img.shields.io/badge/API-ServeRest-green)](https://github.com/ServeRest/ServeRest/)

# Playwright Serverest (TypeScript)

This is a sample project using Playwright (TypeScript) for E2E and API testing in the application https://serverest.dev and https://front.serverest.dev.

## Pre-requisites

- Git
- Node v18.17+
- npm

## Install

Clone this repo

```bash
git clone https://github.com/AugustoRickes/HW-playwright-serverest
```

Install the dependencies

```bash
npm install
```

Install Playwright browsers (required for E2E):

```bash
npx playwright install
```

## Running the tests/scripts

- All projects: `npx playwright test --config=playwright.config.ts`
- Only API: `npm run test:api`
- Only E2E: `npm run test:e2e`
- Generate Allure report: `npm run allure:generate`
- Show Allure report: `npm run show:report`

## Project structure

```
HW-playwright-serverest/
 ├── .github/
 │   └── workflows/
 │       └── playwright.yml                 # CI configuration
 ├── support/                               # Helper functions, fixtures and page objects
 │   ├── api/                               # API Helpers (TypeScript)
 │   │   ├── helpers.ts
 │   │   ├── user.ts                        # makeUserBody(), postUser(), getUser(), userSchema
 │   │   ├── product.ts                     # makeProductBody(), create/get/update/delete, productSchema
 │   │   └── cart.ts                        # get/create/getById/delete, cartSchema
 │   └── e2e/                               # E2E Helpers (TypeScript)
 │       ├── login.ts
 │       ├── create-user.ts                 # makeUserData(), createUser()
 │       └── product.ts
 ├── tests/                                 # Tests folder (TypeScript)
 │   ├── api/                               # API Tests
 │   │   ├── *.api.test.ts
 │   └── e2e/                               # E2E Tests
 │       ├── *.e2e.test.ts
 ├── .gitignore
 ├── playwright.config.ts                   # Main Playwright config (TS)
 ├── tsconfig.json                          # TypeScript compiler config
 ├── package-lock.json
 ├── package.json
 └── README.md
```

Notes:
- Test data is generated per test/suite using factories (e.g., `makeUserBody`, `makeProductBody`, `makeUserData`) to avoid flakiness and data collisions.
- E2E duplicate email scenario asserts the backend response status (400) to be resilient to UI copy changes.

## Continuous integration

This project has continuous integration with GitHub Actions. The configuration file is located at the path .github/workflows/playwright.yml. Every time a push is made to the main branch, the pipeline is executed. With each execution, an artifact is generated with the test results and saved in that execution, as well as the results are published on the gh-pages and are available for consultation on this [page](https://AugustoRickes.github.io/HW-playwright-serverest/index.html).
