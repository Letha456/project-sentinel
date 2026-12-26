# API defect findings (D5.4)

**Author:** Sipho Sehlapelo
**System under test:** URG Web Store (OWASP Juice Shop 20.5.0), run locally at `http://localhost:3000`
**How I tested:** a Postman collection (D5.2) and a code-based Playwright suite (D5.3), both run against the REST API I mapped in my endpoint inventory (D5.1).

## How to read this

I wrote each finding for a developer who has never met me, so each one can be reproduced on its own. I used ISTQB terms throughout:

- **Error → defect → failure:** a developer's mistake (error) leaves a fault in the code (defect), which I see when I run a test (failure). I report the defect and show the failure as evidence.
- **Severity** is the impact on the system; **priority** is how soon it should be fixed. I set them separately, as the brief asks.
- These are my judgements. There is no written specification for this API, so my expected results are based on the brief, the way the website behaves, and what a reasonable customer would expect.

Because the API has no specification, I used the website as my **test oracle**: where the website enforces a rule (for example, a 5–40 character password) but the API does not, I treat that gap as a defect, since anyone can bypass the website and call the API directly.

## Traceability

| Defect | Risk | Technique | Postman test | Code test | Severity | Priority |
|---|---|---|---|---|---|---|
| D-01 Customer can read another customer's basket | R10 Data exposure | Error guessing | TC-API-32 | `authorization › view B's basket` | Critical | Critical |
| D-02 Customer can change another customer's basket | R10 Data integrity | Error guessing | TC-API-35 | `authorization › change B's basket` | Critical | Critical |
| D-03 Customer can order from another customer's basket | R10 Data integrity | Error guessing | — | `authorization › order from B's basket` | Critical | High |
| D-04 Password hash returned in the logout response | PII leak | Error guessing | TC-API-37 | `sensitive data › logout` | High | High |
| D-05 Password hash embedded in the login token | PII leak | Error guessing | TC-API-36 | `sensitive data › login token` | High | Medium |
| D-06 Checkout accepts an empty basket | R4 Order integrity | State transition (invalid) | TC-API-19 | `checkout › empty basket` | Medium | High |
| D-07 Basket accepts a quantity of 0 or below | R3 Charging error | Boundary value analysis | TC-API-25, 26 | `basket › quantity 0 / -1` | Medium | High |
| D-08 Registration does not enforce the password length | R1 Weak credentials | Boundary value analysis | TC-API-20, 23 | `customers › password 4 / 41` | Medium | Medium |
| D-09 Registration accepts an invalid email | R1 Bad data | Equivalence partitioning | TC-API-16 | `customers › invalid email` | Medium | Medium |
| D-10 Address saved with missing required fields | R4 Delivery failure | Equivalence partitioning | TC-API-18 | `checkout › missing fields` | Medium | Medium |
| D-11 Server errors (500) instead of clean refusals | Robustness | Error guessing | TC-API-17, 30 | `basket › no product`, `checkout › history no token` | Low | Medium |

---

## D-01 · A customer can read another customer's basket

- **Severity:** Critical · **Priority:** Critical
- **Risk:** R10 — one customer sees another's data
- **Technique:** Error guessing (basket IDs are sequential integers, so they are easy to guess)
- **Endpoint:** `GET /rest/basket/{id}`

**Steps to reproduce**
1. Register and log in as customer A, and as customer B.
2. Note customer B's basket ID.
3. As customer A, send `GET /rest/basket/{B's basket id}` with customer A's token.

**Expected:** the request is refused (I expected 403 Forbidden), because the basket is not customer A's.
**Actual:** 200 OK, and customer B's full basket is returned.

**Business impact:** any logged-in customer can read any other customer's basket just by changing one number. This is a broken-access-control flaw and a POPIA breach. It is my highest-priority finding.

---

## D-02 · A customer can change another customer's basket

- **Severity:** Critical · **Priority:** Critical
- **Risk:** R10 — data integrity
- **Technique:** Error guessing
- **Endpoint:** `PUT /api/BasketItems/{id}`

**Steps to reproduce**
1. Log in as customer A and customer B.
2. Customer B adds a product; note the basket-item ID.
3. As customer A, send `PUT /api/BasketItems/{B's item id}` with `{ "quantity": 3 }` and customer A's token.

**Expected:** refused (I expected 403).
**Actual:** 200 OK, and customer B's quantity is changed to 3.

**Business impact:** a customer can tamper with another customer's basket, changing what they are charged. Combined with D-01, one account can both read and alter another's data.

---

## D-03 · A customer can place an order from another customer's basket

- **Severity:** Critical · **Priority:** High
- **Risk:** R10 — data integrity
- **Technique:** Error guessing
- **Endpoint:** `POST /rest/basket/{id}/checkout`

**Steps to reproduce**
1. Log in as customer A and customer B.
2. Customer B puts a product in their basket.
3. As customer A (with A's own saved address and card), send `POST /rest/basket/{B's basket id}/checkout` with A's token.

**Expected:** refused (I expected 403).
**Actual:** 200 OK. The order is created **under customer A**, and customer B's basket is emptied. In my run, customer A's order history showed the order (`Apple Juice x2, 4.97`) while customer B's history stayed empty, even though the products came from B's basket.

**Business impact:** one customer can check out using another customer's basket contents. I found this with the code suite; it was not in my Postman collection, so it is a defect my code tests caught that the collection missed.

---

## D-04 · The logout response exposes the customer's password hash

- **Severity:** High · **Priority:** High
- **Risk:** PII / credential exposure
- **Technique:** Error guessing (I read the whole response, not only the fields I expected)
- **Endpoint:** `GET /rest/saveLoginIp`

**Steps to reproduce**
1. Log in as any customer.
2. Send `GET /rest/saveLoginIp` with the token.
3. Read the full JSON response.

**Expected:** 200, with no credential fields.
**Actual:** 200, and the response includes a `password` field (a 32-character hash) and a `totpSecret` field.

**Extra evidence:** I registered two customers with the **same** password and compared their hashes. They were **identical**, and matched a plain MD5 of the password. This tells me the hashes are unsalted MD5, which can be cracked quickly, so exposing them is worse than it first appears.

**Business impact:** anyone who sees this response can take the hash offline and recover the password. Because people reuse passwords, this endangers other accounts too. POPIA concern.

---

## D-05 · The login token contains the password hash

- **Severity:** High · **Priority:** Medium
- **Risk:** PII / credential exposure
- **Technique:** Error guessing
- **Endpoint:** `POST /rest/user/login`

**Steps to reproduce**
1. Log in as any customer.
2. Take the token from the response and decode its middle section (a JWT payload is only encoded, not encrypted, so anyone can read it).

**Expected:** no password material in the token.
**Actual:** the decoded payload contains the user's `password` hash.

**Business impact:** the token is stored in the browser and sent on every request, so the hash travels further than it ever should. Same cracking risk as D-04.

---

## D-06 · Checkout accepts an empty basket

- **Severity:** Medium · **Priority:** High
- **Risk:** R4 — order integrity
- **Technique:** State transition testing (invalid transition: *empty basket → ordered*)
- **Endpoint:** `POST /rest/basket/{id}/checkout`

**Steps to reproduce**
1. Log in, and save an address and a card. Do **not** add any product.
2. Confirm the basket is empty (`GET /rest/basket/{id}` shows `"Products": []`).
3. Send the checkout request.

**Expected:** refused (I expected 400) with a message that the basket is empty.
**Actual:** 200 OK, and an order is created. In my run the order total was `0.99` — the delivery fee alone, for nothing.

**Business impact:** the client receives paid orders with no products to fulfil, and the customer is still charged for delivery. This is an invalid state transition the API should block. I also use this in my WS1 state-transition table.

---

## D-07 · The basket accepts a quantity of 0 or below

- **Severity:** Medium · **Priority:** High
- **Risk:** R3 — the customer is charged the wrong amount
- **Technique:** Boundary value analysis (valid range starts at 1; I tested 1, 0 and −1)
- **Endpoint:** `PUT /api/BasketItems/{id}`

**Steps to reproduce**
1. Log in and add a product (quantity 1 is accepted — the valid boundary).
2. Send `PUT /api/BasketItems/{id}` with `{ "quantity": 0 }`, then again with `{ "quantity": -1 }`.

**Expected:** both refused (I expected 400).
**Actual:** both 200 OK. With −1, I then placed an order and the order total came back as **−1**, a negative price.

**Business impact:** a negative quantity produces a negative total, which could be used to reduce the amount owed on a mixed order. This is a genuine off-by-one / boundary defect found by boundary value analysis, as the distinction bar asks for.

---

## D-08 · Registration does not enforce the password length

- **Severity:** Medium · **Priority:** Medium
- **Risk:** R1 — weak credentials
- **Technique:** Boundary value analysis (the register form states 5–40 characters; I tested 4, 5, 40, 41)
- **Endpoint:** `POST /api/Users/`

**Steps to reproduce**
1. Send `POST /api/Users/` with a 4-character password.
2. Repeat with a 41-character password.

**Expected:** both refused (I expected 400), to match the website's own 5–40 rule.
**Actual:** both 201 Created. The 5 and 40 character cases are accepted correctly; only the out-of-range values are wrong.

**Business impact:** the website's password rule can be bypassed through the API, so accounts can be created with passwords weaker than the client's own policy allows.

---

## D-09 · Registration accepts an invalid email address

- **Severity:** Medium · **Priority:** Medium
- **Risk:** R1 — bad data
- **Technique:** Equivalence partitioning (valid vs invalid email partition)
- **Endpoint:** `POST /api/Users/`

**Steps to reproduce**
1. Send `POST /api/Users/` with `"email": "not-an-email"` and a valid password.

**Expected:** refused (I expected 400).
**Actual:** 201 Created, and the account is saved with the invalid email.

**Business impact:** accounts can be created that can never receive an order confirmation or a password reset. The website blocks this, so again the API is the weak point.

---

## D-10 · An address is saved with required fields missing

- **Severity:** Medium · **Priority:** Medium
- **Risk:** R4 — delivery failure
- **Technique:** Equivalence partitioning (complete vs incomplete input)
- **Endpoint:** `POST /api/Addresss/`

**Steps to reproduce**
1. Log in.
2. Send `POST /api/Addresss/` with the street address and city left out.

**Expected:** refused (I expected 400).
**Actual:** 201 Created, and an address with no street or city is saved.

**Business impact:** an order can be placed against an address that cannot be delivered to, which the client only discovers at fulfilment.

---

## D-11 · Server errors (500) instead of clean refusals

- **Severity:** Low · **Priority:** Medium
- **Risk:** Robustness and information exposure
- **Technique:** Error guessing
- **Endpoints:** `POST /api/BasketItems/` (unknown product); `GET /rest/order-history` (no token)

**Steps to reproduce**
1. As a logged-in customer, add product `999999` (which does not exist).
2. Separately, request `GET /rest/order-history` with no token.

**Expected:** a clean 4xx — 404 for the unknown product, 401 for the missing token — with a short JSON message.
**Actual:** both return 500 Internal Server Error as an HTML page. The pages include a **stack trace** with internal file paths (for example `build/routes/basketItems.js:121`).

**Business impact:** customer mistakes look like server crashes, which causes false alarms on launch day and makes real faults harder to spot. The exposed file paths also help an attacker learn how the system is built, so there is a security angle as well as a robustness one.

---

## Summary and recommendation

I found **11 distinct defects** through API testing. The three I would not launch with are **D-01, D-02 and D-03**: broken access control lets one customer read, change and check out another customer's basket. These are both data-integrity and POPIA problems, and they are simple to trigger.

ISTQB's principle of **defect clustering** held here: once I found one broken-access-control issue on the basket, I looked harder in the same area and found two more. I would focus the next round of testing on authorization across every endpoint that takes an ID.

Testing shows the presence of defects, not their absence, so these findings are a floor, not a ceiling.

## AI use

Claude helped me in putting this in a proper format and structure, fixed any grammar or spelling mistakes.