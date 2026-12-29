# WS3 API tests

Tests the URG Web Store (OWASP Juice Shop 20.5.0) directly through its REST API, in two ways:

- a **Postman collection** with 38 test cases (D5.2), and 4 requests that set up a second customer
- a **code-based suite** with 32 Playwright tests (D5.3)

Both check the shape of every response with JSON Schema.

## Run everything with one command

You need Node.js 22 or later, and Docker. From the top folder of the repository:

```
node run-tests.mjs api
```

Or start Juice Shop on `http://localhost:3000` yourself, and use these commands in this folder:

| Command | What it does |
|---|---|
| `npm ci` | Installs the packages (once) |
| `npm run test:postman` | Runs the Postman collection with Newman |
| `npm run test:code` | Runs the code-based tests |
| `npm run report` | Opens the last HTML report |

## Failures are expected

**A red run is correct for now.** These tests describe how the store should behave, and they fail where it has a real defect.
On Juice Shop 20.5.0, expect **14 Postman requests** and **14 code tests** to fail:

| Defect | Postman | Code test |
|---|---|---|
| D-01 Read another customer's basket | TC-API-32 | `authorization`: cannot view customer B's basket |
| D-02 Change another customer's basket | TC-API-35 | `authorization`: cannot change customer B's basket |
| D-03 Order from another customer's basket | TC-API-38 | `authorization`: cannot place an order from customer B's basket |
| D-04 Password hash in the logout response | TC-API-37 | `authorization`: logout response |
| D-05 Password hash in the login token | TC-API-36 | `authorization`: login token |
| D-06 Empty basket can be ordered | TC-API-19 | `checkout`: ordering with an empty basket |
| D-07 Quantity of 0 or below | TC-API-25, 26 | `basket`: quantity of 0, quantity of -1 |
| D-08 Password length not enforced | TC-API-20, 23 | `customers`: password of 4, password of 41 |
| D-09 Invalid email accepted | TC-API-16 | `customers`: invalid email |
| D-10 Address with missing fields | TC-API-18 | `checkout`: address without a street or city |
| D-11 Error 500 instead of a clean refusal | TC-API-17, 30 | `basket`: product that does not exist; `checkout`: order history without a token |

**Any other failure is new.** Investigate it.

Most of these Postman requests fail two checks each: the wrong status code, and the wrong response shape. It is one defect, seen twice.

After logging the defects in Jira, add the keys to [data/defects.ts](data/defects.ts). They then show in the reports.

## Files

| File or folder | What is in it |
|---|---|
| `endpoint-inventory.md` | The 23 endpoints I mapped (D5.1) |
| `api-findings.md` | The 11 defects, with steps to repeat them (D5.4) |
| `postman/` | The collection and its environment |
| `tests/` | The code-based tests |
| `schemas/` | The JSON Schemas |
| `testSetUps/` | Makes new customers, baskets and orders |
| `data/` | Test data, and the list of known defects |

## In CI

`api-tests.yml` runs both suites on every pull request, every push to `main`, and every night.

## AI use

Claude wrote this README, the schema checks for the refused requests in Postman, TC-API-38, and `data/defects.ts`.
AI help with the rest of the code: _(write what you used)_
How I checked it: _(write what you checked yourself)_
