# WS4 Mobile — Defect Findings

Project SENTINEL · Ubuntu Retail Group (URG) mobile app
Application under test: Sauce Labs *My Demo App* (native Android, `com.saucelabs.mydemoapp.android`, `mda-2.3.0-27.apk`)
Tester: Sipho Sehlapelo

Two defects were found during WS4 mobile test automation. Each is reproduced by an automated test case that asserts the *correct* required behaviour and therefore fails against the current build. The failing test is the evidence; it is intentionally left red and mapped to the defect below.

---

## MB-DEF-01 — Item quantity can be reduced below the minimum of 1

- **Test case:** TC-MB-06 (`productDetail.spec.ts`)
- **Risk / requirement:** A product's order quantity must never drop below 1; quantity drives the line total and the order.
- **Technique:** Boundary Value Analysis — the lower boundary of the quantity field (minimum = 1) is tested. Off-by-one at a boundary.
- **Severity:** Medium–High — an invalid quantity (0) can flow into the cart total and the order, producing incorrect pricing and an invalid order line.
- **Priority:** High — quantity feeds pricing and checkout, which are core purchase paths.
- **Steps to reproduce:**
  1. Clear app state and launch the app.
  2. Open any product to its detail screen (quantity shows `1`).
  3. Tap the **decrease** ("-") control once.
- **Expected:** Quantity stays at `1`; the decrease control is disabled or ignored at the minimum.
- **Actual:** Quantity decreases to `0`.
- **Status:** Open
- **Evidence:** TC-MB-06 fails with `Expected: "1" / Received: "0"`.

---

## MB-DEF-02 — Login accepts any credentials (broken authentication)

- **Test case:** TC-MB-11 (`login.spec.ts`)
- **Risk / requirement:** The login screen must authenticate users — only valid credentials may grant access.
- **Technique:** Negative testing / Equivalence Partitioning — the "invalid credentials" partition must be rejected. Security testing.
- **Severity:** High — authentication is effectively bypassed; the login control does not verify credentials. On a real retailer this would expose customer accounts, order history and saved address/payment details.
- **Priority:** High — core security control; must be fixed before launch.
- **Steps to reproduce:**
  1. Clear app state and launch the app (not logged in).
  2. Open the menu → **Log In**.
  3. Enter credentials that are not valid, e.g. `wrong@example.com` / `wrongpass`.
  4. Tap the login button.
- **Expected:** Login is rejected; an error is shown; the user remains on the login screen (the Products catalog is not shown).
- **Actual:** The user is logged in and taken to the Products catalog. Any username/password combination is accepted.
- **Status:** Open
- **Evidence:** TC-MB-11 fails — after invalid credentials the login form is gone and the app has navigated to the catalog; manually reproduced with multiple arbitrary inputs.

---

## Notes for the report

- Both defects are recorded as **observed behaviour against URG's requirements**. Expected behaviour should be confirmed against the written requirement/spec before severity is finalised.
- The application under test is a demo app, so a reviewer may attribute these to the sandbox. The WS4 remit is to test against URG's requirements: a quantity field that underflows and a login that authenticates nobody both fail those requirements, so they are logged.
