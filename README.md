# Fintech QA Framework

Playwright automation suite (JavaScript, Page Object Model) covering API tests (users + transactions) and UI tests (registration + transaction flows) against a mocked fintech app.

## AI Assistance

I used Claude (Anthropic's Claude Code) as a pairing tool throughout this build — scaffolding the mock server/frontend, drafting helper and page object boilerplate, refactoring, and reviewing the code against the assignment brief. The architecture, test design, and trade-off decisions are mine, and I'm happy to walk through any part of it.

## Setup

```bash
npm install
npx playwright install chromium
```

## Run

```bash
npm test                                              # all tests (auto-starts the mock API on :4000)
npx playwright test --project="UI Automation (Mocked)"
npx playwright test --project="API Automation"
npx playwright test tests/ui/userRegistration.spec.js
npx playwright show-report
```

## Structure

```
config/          Environment definitions (local / staging / production)
data/            Test data factories + shared constants
mock-server/     Express app implementing the 4 endpoints in-memory
mock-frontend/   Static registration/transactions pages, served via route mocking
pageObjects/     Page Object Model classes
tests/ui/        UI specs
tests/api/       API specs
utilities/       API client helpers, UI mocking/sync helper, custom assertions
```

UI tests don't need a running frontend server — `uiUtil.mockPage()` intercepts navigation via `page.route()` and serves the mock HTML straight off disk, same as the API mocking.

## Environments

`config/environments.js` defines `local`, `staging`, and `production`, selected via `TEST_ENV`:

```bash
TEST_ENV=staging npx playwright test    # points at real staging hosts, no local mock server
npx playwright test                     # defaults to TEST_ENV=local, auto-starts the mock API
```

## Test Data

`data/factories.js` generates fresh payloads per test (UI registration/transaction forms and API user/transaction bodies), with an `overrides` object for pinning specific fields when a test needs to assert on them.

## Custom Assertions

`utilities/customExpect.js` extends Playwright's `expect` with `toBeSuccessfulApiResponse()` (2xx status). Import `expect` from this file in specs that use it.

## Reporting

- Test results: HTML, JSON (`test-results/results.json`), and list reporters.
- Screenshots are captured automatically on UI test failures.
- Every API call made through `UserAPIHelper`/`TransactionAPIHelper` logs its method, URL, and response status to the console.
