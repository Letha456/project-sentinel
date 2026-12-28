# WS4 Mobile — Test Summary & Traceability

Project SENTINEL · Ubuntu Retail Group (URG)
Application under test: Sauce Labs *My Demo App* (native Android, `com.saucelabs.mydemoapp.android`)
Framework: WebdriverIO + Appium (UiAutomator2) + Mocha + TypeScript, Page Object Model
Tester: Sipho Sehlapelo

## Result summary

| Metric | Count |
|---|---|
| Functional test cases (TC-MB-01 → TC-MB-12) | 12 |
| Smoke checks | 2 |
| Passing | 10 functional + 2 smoke |
| Failing by design (map to defects) | 2 |
| Defects found | 2 (MB-DEF-01, MB-DEF-02) |

The two failing tests are intentional: each asserts the required behaviour and fails against the current build, documenting a defect. See `mobile-findings.md`.

## Traceability matrix

| Test ID | Title | Risk / requirement | Technique | Result |
|---|---|---|---|---|
| TC-MB-01 | Products screen shows when the app opens | App launches to a usable catalog | Use case testing | Pass |
| TC-MB-02 | Lists several products, each with a price | Catalog displays products and prices | Use case / data presence | Pass |
| TC-MB-03 | Every product price is in currency format | Prices render correctly (currency symbol) | Output validation / equivalence | Pass |
| TC-MB-04 | Tapping a product opens its detail page | Navigation catalog → detail | State transition | Pass |
| TC-MB-05 | Quantity increases when "+" is tapped | Quantity control increments | State transition / boundary | Pass |
| TC-MB-06 | Quantity cannot go below one | Quantity lower boundary (min = 1) | Boundary value analysis | **Fail → MB-DEF-01** |
| TC-MB-07 | Adds a product to the cart (qty 1, badge updates) | Add-to-cart updates cart + badge | Use case testing | Pass |
| TC-MB-08 | Cart total equals the item price for one item | Pricing correctness, single item | Output validation | Pass |
| TC-MB-09 | Total is twice the unit price for quantity two | Pricing calculation scales with qty | Boundary / calculation | Pass |
| TC-MB-10 | A registered user can log in | Authentication accepts valid credentials | Use case / valid partition | Pass |
| TC-MB-11 | Invalid username and password are refused | Authentication rejects invalid credentials | Equivalence partitioning / security | **Fail → MB-DEF-02** |
| TC-MB-12 | Full purchase from product to confirmation | End-to-end checkout journey (critical path) | Use case / end-to-end | Pass |

## Performance (cold start)

| Measurement | Value |
|---|---|
| Launcher activity | `SplashActivity` (resolved via `cmd package resolve-activity`) |
| Iterations | 10 |
| Average cold start | ~921 ms |
| Min / Max | 731 ms / 1739 ms |

Measured with `scripts/cold-start.mjs` (`adb shell am start -W`), output in `reports/performance/cold-start.csv`.
**Pending:** compare against the NFR-08 cold-start target (to be confirmed with the test lead) to record pass/fail. Optional: CPU/memory profiling via Android Studio profiler if the brief requires it.

## Test design foundations applied

- **Equivalence partitioning** — valid vs invalid login partitions (TC-MB-10 / TC-MB-11).
- **Boundary value analysis** — quantity minimum of 1 (TC-MB-06); quantity-to-total scaling (TC-MB-09).
- **State transition** — catalog → detail → cart → checkout navigation.
- **Use case testing** — real user journeys, culminating in the end-to-end purchase (TC-MB-12).
- **Error / defect / failure** — TC-MB-06 and TC-MB-11 failures are *failures* observed from underlying *defects* in the build.
- **Severity vs priority** — applied when logging MB-DEF-01 and MB-DEF-02.
- **Test independence** — every spec resets state (`mobile: clearApp` + relaunch) in `beforeEach`, so tests pass in isolation *and* in the full suite.
