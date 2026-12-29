# WS6 Security test report (D8.1)

**Tester:** Sipho Sehlapelo
**Tested:** 29 December 2026
**System under test:** URG Web Store (OWASP Juice Shop 20.5.0), my own local copy only
**Tools:** Node.js checks, Postman, OWASP ZAP

## 1. The answer

**Do not launch yet.** NFR-05 allows no open Critical or High security findings at go-live. I confirmed seven.

In plain language, today:

- One customer can open another customer's basket.
- The login token carries the customer's password in a weakly protected form, and it keeps working after they log out.
- Anyone can post reviews under any name, including URG's.
- One person sending many requests can take the whole store offline.
- A folder of internal files is open to anyone on the internet.
- The product search is open to SQL injection, a serious database attack.

The first two can expose personal information, which is a POPIA risk for URG. All six need a fix and a retest before launch.

## 2. Confirmed vulnerabilities

| ID | Vulnerability | Type | Severity | Priority | Evidence | Jira |
|---|---|---|---|---|---|---|
| SEC-01 | A customer can open another customer's basket | Broken access control | High | High | [checks](evidence/checks.md), D-01 | _(link)_ |
| SEC-02 | The login token contains the password hash, as MD5 with no salt | Sensitive data exposure | High | High | [checks](evidence/checks.md), D-05 | _(link)_ |
| SEC-03 | The login token still works after logging out | Broken session handling | High | Medium | [checks](evidence/checks.md) | _(link)_ |
| SEC-04 | Reviews can be posted without logging in, under any name | Missing authentication | High | Medium | [checks](evidence/checks.md) | _(link)_ |
| SEC-05 | Non-stop requests to product reviews crash the store | Denial of service | Critical | Medium | [performance report](../ws5-performance/performance-report.md), PERF-01 | _(link)_ |
| SEC-06 | A folder with internal files is open to everyone | Missing access control | High | High | [checks](evidence/checks.md), ZAP baseline scan | _(link)_ |
| SEC-07 | Product search is vulnerable to SQL injection | Injection | Critical | High | [ZAP full scan](zap/full-report.md), confirmed by hand | _(link)_ |

### SEC-01: One customer can open another customer's basket

- **Steps:** Log in as Bob. Request `GET /rest/basket/{id}` with the number of Alice's basket.
- **Expected:** 403 Forbidden.
- **Actual:** 200, with Alice's items. Basket numbers count up, so other numbers are easy to guess.
- **Business impact:** Customers' shopping is not private. My API tests also showed that a basket can be changed and checked out by someone else (D-02, D-03).
- **Fix:** On every request, check that the basket belongs to the logged-in customer.

### SEC-02: The login token contains the password hash

- **Steps:** Log in. Decode the middle part of the token.
- **Expected:** No password data.
- **Actual:** The token holds the password hash. It is plain MD5 with no salt, which is an outdated method that lets attackers guess passwords very quickly.
- **Business impact:** Anyone who gets a token can try to work out the password. Many people reuse passwords, so other accounts are at risk too.
- **Fix:** Remove the hash from the token. Store passwords with a modern method such as Argon2id or bcrypt.

### SEC-03: The login token still works after logging out

- **Steps:** Log in and copy the token. Log out. Request `GET /api/Addresss` with the old token.
- **Expected:** 401 Unauthorized. A made-up token does get 401.
- **Actual:** 200.
- **Business impact:** Logging out does not protect a customer whose token was stolen, for example on a shared computer.
- **Fix:** End the session on the server at logout, and give tokens a short life.

### SEC-04: Reviews can be posted without logging in, under any name

- **Steps:** Without a token, send `PUT /rest/products/6/reviews` with any author.
- **Expected:** 401 Unauthorized.
- **Actual:** 201. The review appears under the name I typed.
- **Business impact:** Competitors or scammers could post fake reviews in the name of real customers or URG staff.
- **Fix:** Require a login, and take the author from the login instead of the request.

### SEC-05: Non-stop requests to product reviews crash the store

- **Steps, proof and cause:** See PERF-01 in the performance report. It happened in both runs.
- **Business impact:** One person could take the store offline on launch day. It stays offline until someone restarts it.
- **Fix:** Limit how many requests one visitor can send, and restart the store automatically.

### SEC-06: A folder with internal files is open to everyone

- **Steps:** Without logging in, open `/ftp` in a browser. ZAP found this address during the baseline scan.
- **Expected:** The page is refused.
- **Actual:** A list of internal files, with names that suggest company acquisitions, backups and a password database (`incident-support.kdbx`).
- **Business impact:** Confidential business information may be public.
- **Fix:** Remove the folder from the website, and check who has already downloaded from it.

### SEC-07: Product search is vulnerable to SQL injection

- **How I found it:** ZAP's full scan flagged it, and I confirmed it by hand.
- **Proof:** Adding a single quote character to a search makes the shop return `500 Internal Server Error` with the database message `SQLITE_ERROR: ... syntax error`. That message only appears when what the customer types is placed directly into the database query, which is exactly the weakness SQL injection relies on.
- **Expected:** The search treats the input as text and returns 0 results or a clean error.
- **Business impact:** This is the most serious finding. An attacker who shapes the input carefully could read, change or delete data in the store's database, including other customers' details. OWASP lists injection among the top web risks.
- **Fix:** Never build a database query by joining text together. Use parameterised queries, so the database always treats input as data, never as a command. Retest the whole search afterwards.

## 3. How two findings combine

SEC-02 and SEC-03 are worse together than apart.

| Step | What happens | Proven? |
|---|---|---|
| 1 | An attacker gets hold of one token, for example from a shared computer | Assumed |
| 2 | The customer logs out, but the token still works | Yes, SEC-03 |
| 3 | The attacker reads the password hash inside the token | Yes, SEC-02 |
| 4 | The hash is MD5 with no salt, so a common password can be guessed offline | Partly: I confirmed the method, but did not try to crack a password |
| 5 | The attacker logs in with the real password | Not tested |

**Bigger impact:** one short slip can become lasting control of the account, and logging out does not stop it.

## 4. Threat model

### Web store

```mermaid
flowchart LR
  customer([Customer]) -->|1. Clicks and forms| browser
  attacker([Attacker]) -->|2. Direct requests| api
  subgraph B1[Trust boundary: customer's device]
    browser[Website in the browser]
  end
  browser -->|3. Requests with login token| api
  subgraph B2[Trust boundary: URG server]
    api[Store API]
    db[(Customers, orders, baskets)]
    reviews[(Product reviews)]
    api -->|4. Read and save| db
    api -->|5. Read and save| reviews
  end
```

### JuiceBot

This is based on the design in the client brief. I did not build or test a JuiceBot.

```mermaid
flowchart LR
  customer([Customer]) -->|1. Chat message| chat
  subgraph B3[Trust boundary: JuiceBot server]
    chat[Chat API]
    model[Language model]
    policy[(Catalogue and policy)]
    tool[Order status tool]
    orders[(Orders)]
    chat -->|2. Prompt| model
    policy -->|3. Facts| model
    model -->|4. Order number| tool
    tool --> orders
  end
  reviews[(Product reviews written by the public)] -->|5. Untrusted text| model
```

A trust boundary is a line where data comes from somewhere we do not control. Everything that crosses it must be checked.

### Threats (STRIDE)

| Letter | Meaning | Web store | JuiceBot |
|---|---|---|---|
| **S** Spoofing | Pretending to be someone else | Reviews under any name. **Confirmed: SEC-04** | A user claims to be another customer |
| **T** Tampering | Changing data | Changing another customer's basket, and SQL injection in search. **Confirmed: D-02, SEC-07** | A review contains hidden instructions for the bot |
| **R** Repudiation | Denying an action | Fake authors make it hard to prove who wrote a review. **Linked to SEC-04** | Chats are not logged, so nobody can prove what the bot promised |
| **I** Information disclosure | Seeing private data | Other baskets, the hash in the token, and internal files. **Confirmed: SEC-01, SEC-02, SEC-06** | The bot shares another customer's order |
| **D** Denial of service | Taking it offline | Crash through product reviews. **Confirmed: SEC-05** | Long messages keep the model busy |
| **E** Elevation of privilege | Getting more rights | A normal customer uses admin functions. **Not tested** | The bot is talked into a discount above 10% |

The JuiceBot threats are ideas from the design, not findings.

## 5. ASVS checks

I chose five Level 1 controls from OWASP ASVS 4.0.3, covering the areas where a store holds the most risk. Evidence: [checks](evidence/checks.md).

| Control | What it asks for | Result | What I saw |
|---|---|---|---|
| 2.1.1 | Passwords have at least 12 characters | **Fail** | A 5-character password is accepted |
| 3.3.1 | Logging out ends the session | **Fail** | The old token still works (SEC-03) |
| 4.2.1 | Customers cannot reach each other's records | **Fail** | Bob opened Alice's basket (SEC-01) |
| 14.4.4 | Responses tell browsers not to guess file types (`nosniff`) | **Fail** | Present on 6 of 7 responses I sampled. ZAP showed me that the live-update address (`/socket.io/`) does not send it |
| 9.1.1 | All connections use HTTPS | **Not applicable** | My local copy has no HTTPS. Check this on the real URG server before launch |

## 6. OWASP ZAP scans

| Scan | How | Report |
|---|---|---|
| Baseline | Looks around without attacking. Also runs in CI | [report](zap/baseline-report.md) |
| Full, logged in | Attacks the store as a test customer | [report](zap/full-report.md) |

ZAP finds patterns, not proof, so I judged every alert myself.

### Baseline scan: 15 alerts, 53 checks passed

| Alert | Verdict | Why | Action |
|---|---|---|---|
| Content Security Policy not set | **True positive** | The home page does not send this header, so the browser has less protection against injected code | Add it. Medium |
| Session ID in URL | **True positive** | The live-update address puts its connection ID in the web address. It is not the login token, so the impact is small | Low |
| Off-site redirect | **True positive, limited** | `/redirect` sends visitors to GitHub. It refused `example.com`, so there is a list of allowed sites | Review the list. Low |
| Cross-domain misconfiguration | **True positive, limited** | Every website may read the store's public answers. Private data still needs a login token | Allow only URG's own sites. Low |
| X-Content-Type-Options missing | **True positive** | Missing only on `/socket.io/` | Add it. Low |
| Anti-clickjacking header missing | **False positive** | Missing only on `/socket.io/`, which has no page to click on. Normal pages have the header | None |
| Permissions Policy not set | **False positive** | Same address. Normal pages have the header | None |
| Private IP disclosure | **True positive** | The public settings page shows `192.168.99.100`, an internal test address | Hide it. Low |
| Dangerous JS functions | **True positive, not exploited** | The website's code switches off a browser safety check in some places. ZAP did not show that this can be abused | Developers should review it. Medium |
| Cross-Origin-Embedder-Policy missing | **True positive** | An extra protection that most stores do not need | Optional. Informational |
| Timestamp disclosure | **False positive** | The numbers are parts of links to another website, not times | None |
| Storable and cacheable content | **True positive, harmless** | These are public files, such as icons and styles | None |
| Modern web application | **Not a problem** | ZAP is only describing how the website is built | None |
| Authentication request identified | **Not a problem** | ZAP found the login page | None |
| Session management response identified | **False positive** | The code it found stores progress in the training app. It is not a login session | None |

### Full scan, logged in: 14 alerts, 129 checks passed

The full scan repeats the baseline alerts and adds the ones below. I judged each one.

| Alert | Verdict | Why | Action |
|---|---|---|---|
| SQL Injection | **True positive** | A stray quote in the search returns a database syntax error (SEC-07). This is the most serious alert | Fix with parameterised queries. High |
| Application Error Disclosure | **True positive** | `/rest/user/reset-password` returns a 500 with internal file paths in the message. Same family as D-11 | Return a clean error. Medium |
| Private IP disclosure (on the 500) | **True positive** | The same error page shows an internal address | Hide it. Low |
| External Redirect | **True positive, limited** | Same `/redirect` page as the baseline. It only follows a list of allowed sites | Review the list. Low |
| SQL Injection flagged on login | **Needs a closer look** | ZAP flagged a 500 on login, but on my copy a normal wrong login returns a clean 401. Treat it as a candidate and test the login query by hand before the report is final | Investigate |

The remaining full-scan alerts (missing headers, timestamps, session ID in the live-update address) are the same as the baseline, and I judged them there.


## 7. What I did not cover

- I tested a local copy, so HTTPS, the network and URG's real servers are not covered.
- I did not test admin functions or a working JuiceBot.
- ZAP adds its login token to requests, but may not reach every page of a website like this one.
- Finding six problems does not mean there are only six.

## 8. Recommendations

| # | Action | Fixes | When |
|---|---|---|---|
| 1 | Check ownership on every basket, order and address request | SEC-01 | Before launch |
| 2 | Take the hash out of the token and replace MD5 | SEC-02 | Before launch |
| 3 | End sessions on the server at logout | SEC-03 | Before launch |
| 4 | Require a login for reviews | SEC-04 | Before launch |
| 5 | Limit requests per visitor and restart automatically | SEC-05 | Before launch |
| 6 | Close the `/ftp` folder | SEC-06 | Before launch |
| 7 | Ask for passwords of at least 12 characters | ASVS 2.1.1 | Give it an owner and a date |
| 8 | Retest all six findings after the fixes | All | Before launch |

## AI use

Claude wrote the check scripts, first spotted SEC-03 and SEC-04 on its own copy of the store, and drafted the threat model and this report. I ran the checks and scans on my own copy.

How I checked it: _(write what you checked yourself, for example repeating SEC-01 in Postman)_
