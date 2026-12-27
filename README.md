# Automation Exercise — Playwright + TypeScript E2E Suite

[![Playwright E2E CI](https://github.com/dustin-nkd/automationexercise-ui-playwright-typescript/actions/workflows/ci.yml/badge.svg)](https://github.com/dustin-nkd/automationexercise-ui-playwright-typescript/actions/workflows/ci.yml)
[![Allure Report](https://img.shields.io/badge/Allure-Live%20Report-orange?logo=qameta)](https://dustin-nkd.github.io/automationexercise-ui-playwright-typescript/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.x-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Playwright](https://img.shields.io/badge/Playwright-Chromium-2EAD33?logo=playwright)](https://playwright.dev/)

End-to-end UI automation suite for [automationexercise.com](https://www.automationexercise.com) built with **Playwright**, **TypeScript**, and **Allure Report**. Covers all **26 official test cases** plus a home page smoke test (**27 specs total**), structured with the **Page Object Model (POM)**, reusable UI components, custom fixtures, API-backed test data isolation, ESLint, Prettier, and automated GitHub Actions CI.

## Highlights

- **Full official coverage**: TC1–TC26 implemented as readable, step-by-step specs using `test.step(...)` with **zero raw locators in test files**.
- **Clean POM + Component architecture**: 14 Page Objects and 4 shared Components wired through custom Playwright fixtures (`src/fixtures/test.ts`).
- **Centralized browser hooks**: The overridden `page` fixture automatically blocks ad-network requests (`src/utils/ads-blocker.ts`) and accepts native confirmation dialogs.
- **Deterministic interactions on legacy jQuery/Bootstrap UI**:
    - Shared typed helper `waitForJQueryEvent()` waits for late-bound jQuery handlers (`#contact-us-form` submit, `.cart` click, `.check_out` click).
    - `Sidebar.selectCategory()` checks Bootstrap's `.in` class with retry instead of `isVisible()` to avoid FOUC races before `bootstrap.min.css` loads.
    - `PaymentPage.expectOrderPlaced()` verifies `/payment_done/<amount>` and `Order Placed!` instead of racing the brief client-side alert during form POST.
- **Isolated test accounts**: Tests create unique users via the site's API (`POST /api/createAccount`), verify JSON `responseCode`/`message`, and clean up via `DELETE /api/deleteAccount` in `finally` blocks (`deleteAccountIfNeeded()`).
- **Quality gates**: Strict TypeScript (`strict`, `noUncheckedIndexedAccess`), ESLint (`eslint-plugin-playwright`, no `any`), and Prettier enforced locally and in CI.
- **CI & Allure history**: GitHub Actions runs checks + E2E tests, uploads artifacts, and publishes Allure Reports with 20-run history to GitHub Pages.

## Architecture

```mermaid
flowchart LR
    Specs["tests/**/*.spec.ts<br/>(27 specs)"] --> Fixtures["src/fixtures/test.ts<br/>(Custom Fixtures)"]
    Fixtures --> Hooks["Page Hooks<br/>(Ad Blocker & Dialog Accept)"]
    Fixtures --> Pages["src/pages/*<br/>(14 Page Objects)"]
    Fixtures --> Components["src/components/*<br/>(Header, Footer, Sidebar, CartModal)"]
    Specs --> Data["src/data/*<br/>(Types & Factories)"]
    Specs --> API["src/utils/account-api.ts<br/>(API Provisioning & Cleanup)"]
    Pages --> Utils["src/utils/jquery-wait.ts"]
```

## Project Structure

```text
.
├── .github/workflows/ci.yml   # GitHub Actions CI + Allure Pages deploy
├── src/
│   ├── components/            # Shared UI widgets (header, footer, sidebar, cart-modal)
│   ├── data/                  # Type definitions & randomized payload factories
│   ├── fixtures/              # Custom Playwright test fixtures & global page hooks
│   ├── pages/                 # Page Objects for each application screen
│   └── utils/                 # Account API helper, ad blocker, jQuery event waiter
├── test-data/                 # Static assets (e.g. file upload for TC6)
├── tests/
│   ├── auth/                  # TC1–TC5 (register, login, logout, existing email)
│   ├── cart/                  # TC12, TC13, TC17, TC20, TC22
│   ├── checkout/              # TC14–TC16, TC23, TC24
│   ├── contact/               # TC6 (contact form + attachment upload)
│   ├── navigation/            # Smoke test, TC7, TC10, TC11, TC25, TC26
│   └── products/              # TC8, TC9, TC18, TC19, TC21
├── .editorconfig
├── .env.example
├── .prettierrc
├── eslint.config.mjs
├── playwright.config.ts
└── tsconfig.json
```

## Test Coverage (27 Tests)

| Area       | Spec File                                            | Case                                                          |
| ---------- | ---------------------------------------------------- | ------------------------------------------------------------- |
| Navigation | `tests/navigation/home.smoke.spec.ts`                | Smoke: home page is visible successfully                      |
| Auth       | `tests/auth/register.spec.ts`                        | TC1: Register User (and delete account)                       |
| Auth       | `tests/auth/login.correct.spec.ts`                   | TC2: Login User with correct email and password               |
| Auth       | `tests/auth/login.incorrect.spec.ts`                 | TC3: Login User with incorrect email and password             |
| Auth       | `tests/auth/logout.spec.ts`                          | TC4: Logout User                                              |
| Auth       | `tests/auth/register.existing.spec.ts`               | TC5: Register User with existing email                        |
| Contact    | `tests/contact/contact-us.spec.ts`                   | TC6: Contact Us Form with file upload                         |
| Navigation | `tests/navigation/test-cases.spec.ts`                | TC7: Verify Test Cases Page                                   |
| Products   | `tests/products/products.spec.ts`                    | TC8: Verify All Products and product detail page              |
| Products   | `tests/products/search.spec.ts`                      | TC9: Search Product                                           |
| Navigation | `tests/navigation/subscription.home.spec.ts`         | TC10: Verify Subscription in Home page                        |
| Navigation | `tests/navigation/subscription.cart.spec.ts`         | TC11: Verify Subscription in Cart page                        |
| Cart       | `tests/cart/add-products.spec.ts`                    | TC12: Add Products in Cart                                    |
| Cart       | `tests/cart/quantity.spec.ts`                        | TC13: Verify Product quantity in Cart                         |
| Checkout   | `tests/checkout/place-order.register-while.spec.ts`  | TC14: Place Order: Register while Checkout                    |
| Checkout   | `tests/checkout/place-order.register-before.spec.ts` | TC15: Place Order: Register before Checkout                   |
| Checkout   | `tests/checkout/place-order.login-before.spec.ts`    | TC16: Place Order: Login before Checkout                      |
| Cart       | `tests/cart/remove.spec.ts`                          | TC17: Remove Products From Cart                               |
| Products   | `tests/products/category.spec.ts`                    | TC18: View Category Products                                  |
| Products   | `tests/products/brand.spec.ts`                       | TC19: View & Cart Brand Products                              |
| Cart       | `tests/cart/search-login-cart.spec.ts`               | TC20: Search Products and Verify Cart After Login             |
| Products   | `tests/products/review.spec.ts`                      | TC21: Add review on product                                   |
| Cart       | `tests/cart/recommended.spec.ts`                     | TC22: Add to cart from recommended items                      |
| Checkout   | `tests/checkout/verify-address.spec.ts`              | TC23: Verify address details in checkout page                 |
| Checkout   | `tests/checkout/download-invoice.spec.ts`            | TC24: Download Invoice after purchase order                   |
| Navigation | `tests/navigation/scroll-up.arrow.spec.ts`           | TC25: Verify Scroll Up using 'Arrow' button and Scroll Down   |
| Navigation | `tests/navigation/scroll-up.no-arrow.spec.ts`        | TC26: Verify Scroll Up without 'Arrow' button and Scroll Down |

## Getting Started

### Prerequisites

- **Node.js** 24+ (uses built-in `process.loadEnvFile` for `.env` support)
- **npm** 11+
- **Allure CLI** (optional, for viewing reports locally)

### Installation

```bash
npm ci
npx playwright install chromium
```

### Environment Variables

Copy `.env.example` to `.env` if you want to override defaults locally:

```env
BASE_URL=https://www.automationexercise.com
HEADLESS=true
```

| Variable   | Default                              | Notes                                                     |
| ---------- | ------------------------------------ | --------------------------------------------------------- |
| `BASE_URL` | `https://www.automationexercise.com` | Target base URL                                           |
| `HEADLESS` | `true`                               | Set `HEADLESS=false` locally to run headed; ignored on CI |

## Scripts

| Command                   | Description                                           |
| ------------------------- | ----------------------------------------------------- |
| `npm test`                | Run all 27 tests in Chromium (headless)               |
| `npm run test:headed`     | Run tests with a visible browser window               |
| `npm run test:ui`         | Open Playwright interactive UI mode                   |
| `npm run test:list`       | List all discovered test cases without executing them |
| `npm run typecheck`       | Run TypeScript type checking (`tsc --noEmit`)         |
| `npm run lint`            | Lint code and tests with ESLint + Playwright rules    |
| `npm run lint:fix`        | Auto-fix ESLint issues where possible                 |
| `npm run format`          | Format all files with Prettier                        |
| `npm run format:check`    | Verify Prettier formatting                            |
| `npm run allure:generate` | Build HTML report from `./allure-results`             |
| `npm run allure:open`     | Open the generated Allure report in a browser         |

To target a single spec or folder:

```bash
npx playwright test tests/checkout
npx playwright test tests/products/category.spec.ts --headed
```

## CI/CD & Reporting

The workflow in `.github/workflows/ci.yml` runs on every `push` / `pull_request` targeting `main` and via manual `workflow_dispatch`:

1. Runs `typecheck`, `lint`, and `format:check`.
2. Installs Chromium and runs the full suite (`CI=true`, 1 worker, 2 retries).
3. Generates an **Allure Report** retaining the previous 20 runs of history from `gh-pages`.
4. Uploads `allure-report` (14-day retention) and `test-results` on failure (7-day retention).
5. Publishes the updated Allure Report to GitHub Pages (`gh-pages` branch) on `main`.

> **First-time setup:** In GitHub → **Settings → Pages**, set the source branch to `gh-pages` so the live Allure badge URL serves the latest report.
