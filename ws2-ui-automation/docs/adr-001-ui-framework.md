# ADR 001: UI automation framework

- **Status:** Draft, until Sipho confirms the reasons below
- **Decision owner:** Sipho Sehlapelo
- **Applies to:** `ws2-ui-automation`

## Context

One tester needs a UI suite for the URG Web Store. It must run on Chromium, Firefox and WebKit (NFR-10), run in CI from a clean clone in under 15 minutes, and stay under 2% flaky. There is no specification, so the tests follow product risks.

## Decisions

| Choice | Decision | Why | Also considered |
|---|---|---|---|
| Language | TypeScript | Finds wrong names and types while writing. The API and mobile tests use it too | Java |
| Runner | Playwright Test | Runs all three browser engines in parallel, waits for elements by itself, and records a trace of each failure | Selenium WebDriver, which needs more code for waiting, parallel runs and traces |
| Pattern | Page Object Model | When a page changes, only one file changes. Enough for a store with six main pages | Screenplay, which adds more layers than a suite this size needs |
| Setup | Users, baskets, addresses and cards are made through the API, with Playwright fixtures | Faster and steadier than clicking. Each test asks only for the starting point it needs | Clicking through the UI, or one shared test account |
| Test data | A new random user for every test. Fixed products and addresses are in `data/` | Tests cannot affect each other, so they can run in parallel. No passwords in Git | Shared accounts, or a prepared database |
| Assertions | Playwright's `expect`, which retries until the page is ready. Assertions are in the tests, not in the page objects | No fixed waits. The test shows what is being checked | Checks inside page objects |
| BDD | playwright-bdd, for the 6 scenarios that matter most to the business | Uses the same page objects, setup and report as the other tests | Cucumber, which needs its own runner and setup |
| Reporting | Playwright HTML report for people, and JUnit XML for the flakiness report | Built in, with screenshots and traces inside | Allure, which is one more tool to install |
| Retries | 0 | A retry can hide a flaky test | 1 or 2 retries in CI |
| Settings | `BASE_URL` sets the address. The default is the local store | The same tests run anywhere without code changes | Addresses inside the tests |

## Consequences

**Good**

- 28 tests on three browsers finished in 3 minutes 45 seconds on my laptop (24 December).
- A failure shows straight away, with its evidence.

**The price we pay**

- With no retries, one slow moment on a CI machine can turn a run red.
- Tests rely on some element IDs in the store. If URG renames them, the page objects must change.
- All tests buy the same apple juice, so many runs against one store use up its stock. CI starts a fresh store each time.
- Playwright's WebKit is close to Safari, but it is not Safari on a real Apple device. Branded Edge is not tested. It uses the Chromium engine.
