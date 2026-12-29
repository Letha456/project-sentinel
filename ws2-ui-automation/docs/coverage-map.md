# Automation coverage map (D4.4)

Which product risks the UI suite covers, and which it does not.

The tags (`@R1` to `@R10`) are in the test code. To run the tests for one risk: `npm test -- --grep "@R6"`.
**The risk names were worked out from the tests. Compare them with the WS1 risk list.**

**Result** is the last saved local run: 24 December 2026, 84 of 84 passed on Chromium, Firefox and WebKit.

| Risk | What could go wrong | UI tests | Gherkin scenarios | Result |
|---|---|---|---|---|
| R1 | Customers can't register or log in, or the wrong person can | 12 (`login.spec.ts`, `register.spec.ts`) | 2 (`login.feature`) | Pass |
| R2 | A product can't be added to the basket | 1 (`basket.spec.ts`) | - | Pass |
| R3 | The basket total is wrong | 1 (`basket.spec.ts`) | - | Pass |
| R4 | A customer can't complete an order | 1 (`order.spec.ts`) | 1 (`order.feature`) | Pass |
| R5 | An order goes to the wrong address | 1 (`order.spec.ts`) | - | Pass |
| R6 | A customer is charged the wrong amount | 1 (`order.spec.ts`) | 1 (`order.feature`) | Pass |
| R7 | An invalid coupon gives a discount | 1 (`order.spec.ts`) | 1 (`order.feature`) | Pass |
| R8 | An order disappears after payment | 1 (`orderHistory.spec.ts`) | 1 (`orderHistory.feature`) | Pass |
| R9 | Customers can't find a product | 2 (`search.spec.ts`) | - | Pass |
| R10 | The basket is lost after logging out | 1 (`basket.spec.ts`) | - | Pass |
| | **Total** | **22** | **6** | **28 on each browser** |

## Why the UI suite is green when the store has defects

These tests check what a customer can do on the website, and those journeys work.
Most defects are in the server, where the website's own checks can be skipped. The API suite covers them:

| Risk area | UI result | API result |
|---|---|---|
| Password length and email format | The website refuses them | The server accepts them (D-08, D-09) |
| Basket quantity | The + button works | The server accepts 0 and -1 (D-07) |
| Another customer's data | Not tested in the UI | One customer can open, change and order another's basket (D-01, D-02, D-03) |

## Not covered by UI automation

| Gap | Risk of leaving it |
|---|---|
| Password reset and security questions | A customer locked out of an account may not get back in |
| A valid coupon, the wallet and Deluxe membership | Wrong prices or balances could be missed |
| Order tracking | A customer may not be able to follow an order |
| Reviews, feedback, profile and administration | Problems there are only found by manual testing |
| Branded Edge and real Safari (NFR-10) | Only their engines, Chromium and WebKit, are tested |
