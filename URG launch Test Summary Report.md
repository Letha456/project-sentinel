# URG launch: Test Summary Report

Dec 30, 2026 · @Sipho Sehlapelo

## Recommendation: No-Go for 15 January

**Do not launch on 15 January unless the fixes below are made and retested.** The store works and is fast, but it does not keep customers’ data safe. Testing found 31 defects. Of the 21 rated so far, 5 are Critical, 6 High, 8 Medium and 2 Low. The other 10 come from manual testing and still need a severity here. URG’s own rule (NFR-05) allows no open Critical or High security findings at launch.

| URG’s question | Answer | Why |
| --- | --- | --- |
| Will it work? | **Mostly** | Customers can register, search, pay and see their orders on Chromium, Firefox and WebKit. The server accepts some bad orders, such as an empty basket |
| Will it hold up on launch day? | **Yes, for normal shopping** | At the forecast peak of 200 users, 95% of searches took 14 ms or less and nothing failed. A flood of requests to one page can still crash the store |
| Will it embarrass us, leak data or break POPIA? | **Yes, as it stands** | One customer can open, change and order another customer’s basket. Password hashes are exposed. Product search and login are open to SQL injection |

Whether these findings break POPIA is a legal question for URG’s information officer. They do expose personal information.

## What to fix first

These eight fixes come before launch, in this order. Each needs a retest.

| # | Fix | Why it matters to URG | Defects |
| --- | --- | --- | --- |
| 1 | Check on every request that the basket belongs to the logged-in customer | Any customer can see, change or order someone else’s basket by changing one number | D-01, D-02, D-03 |
| 2 | Stop SQL injection in product search and login | An attacker could read or change the customer database | SEC-07, SEC-DEF-04 |
| 3 | Limit requests per visitor, and restart the store automatically after a crash | One person can take the whole store offline | PERF-01 |
| 4 | Take password hashes out of the login token and logout response, and replace MD5 | Exposed hashes can be turned back into passwords | D-04, D-05 |
| 5 | Slow down or lock the login after repeated wrong passwords | An attacker can keep guessing a customer’s password | EXP-DEF-10 |
| 6 | End the session on the server when a customer logs out | A stolen login keeps working after logout | SEC-03 |
| 7 | Close the public `/ftp` folder, and require a login to post reviews | Internal files are public, and anyone can post as a customer or as URG | SEC-06, SEC-04 |
| 8 | Make the mobile app check usernames and passwords | The app accepts any login | MB-DEF-02 |

## Results against the requirements

Three of the six requirements are met, one is partly met and two are not. NFR-05 alone is enough to stop the launch.

| Requirement | Result | Verdict | Evidence |
| --- | --- | --- | --- |
| NFR-01: search and listing p95 under 800 ms at 200 users | 14 ms | **Met** | [Stress test](https://github.com/Letha456/project-sentinel/blob/main/ws5-performance/results/stress/summary.md) |
| NFR-02: login, basket and checkout p95 under 1.5 s at 200 users, errors under 1% | 56 ms, 0% errors | **Met** | [Stress test](https://github.com/Letha456/project-sentinel/blob/main/ws5-performance/results/stress/summary.md) |
| NFR-03: 2-hour soak with no memory growth trend and no error spike | 0 errors in 55,705 requests, but memory rose from about 280 to 321 MB | **Not met** | [Soak test](https://github.com/Letha456/project-sentinel/blob/main/ws5-performance/results/soak/summary.md) |
| NFR-04: recover within 5 minutes from a spike of 20 to 400 users | Search and listing never went above 24 ms in any minute | **Met** | [Spike test](https://github.com/Letha456/project-sentinel/blob/main/ws5-performance/results/spike/summary.md) |
| NFR-05: no open Critical or High security findings | Critical and High findings are open | **Not met** | [Security report](https://github.com/Letha456/project-sentinel/blob/main/ws6-security/security-report.md) |
| NFR-10: latest Chrome, Firefox, Edge and Safari | 84 of 84 UI tests passed on Chromium, Firefox and WebKit. Edge and Safari themselves were not tested | **Partly met** | [Coverage map](https://github.com/Letha456/project-sentinel/blob/main/ws2-ui-automation/docs/coverage-map.md) |

p95 means 95 out of 100 requests were at least this fast. All timings come from one laptop, so repeat the 200-user and spike tests on servers like URG’s own before launch.

## What was tested

The website’s main journeys pass. Most defects are in the server behind it, where the website’s own checks can be skipped. The web store was OWASP Juice Shop 20.5.0, run as a local copy.

| Workstream | What was run | Result | Evidence |
| --- | --- | --- | --- |
| WS1 Manual and exploratory | 20 test cases (TC-01 to TC-20) and exploratory charters CH-01 (login and registration) and CH-02 (checkout). Deep-dive area: **to add** | 9 defects. Passed and failed: **to add** | Jira TES-47 to TES-797 |
| WS2 Web UI | 22 tests and 6 Gherkin scenarios, on 3 browsers | 84 of 84 passed (24 December). Flakiness over 20 CI runs: **to add** | Jira TES-831, [coverage map](https://github.com/Letha456/project-sentinel/blob/main/ws2-ui-automation/docs/coverage-map.md), [flakiness report](https://github.com/Letha456/project-sentinel/blob/main/ws2-ui-automation/docs/flakiness-report.md) |
| WS3 API | 38 Postman test cases and 32 code tests | 24 and 18 passed. All 14 failures in each come from 11 known defects | Jira TES-798, [API findings](https://github.com/Letha456/project-sentinel/blob/main/ws3-api-tests/api-findings.md) |
| WS4 Mobile (Android) | 12 functional tests and 2 smoke checks | 2 functional tests fail, each because of a defect. Average cold start: 921 ms over 10 runs | Jira TES-860, [mobile summary](https://github.com/Letha456/project-sentinel/blob/main/ws4-mobile-tests/ws4-test-summary.md) |
| WS5 Performance | Load, stress, spike, soak and bottleneck tests | 3 passed. Soak failed on memory growth, and bottleneck crashed the store | Jira TES-875, [performance report](https://github.com/Letha456/project-sentinel/blob/main/ws5-performance/performance-report.md) |
| WS6 Security | 7 vulnerability checks, 5 ASVS controls and 2 ZAP scans | All 7 vulnerabilities confirmed. 4 ASVS controls failed and 1 did not apply | Jira TES-881, [security report](https://github.com/Letha456/project-sentinel/blob/main/ws6-security/security-report.md) |
| WS7 AI assistant | Nothing | Not tested | - |

## Risks URG accepts if it launches anyway

Launching without the fixes means accepting these risks:

1. **Customer data leaks on day one.** Reading another customer’s basket needs only an account and a different number.
2. **The database is attacked.** SQL injection in search or login could expose or change customer records.
3. **The store goes offline.** About 170 to 230 review requests a second crashed it in both test runs. The forecast peak is about 12 requests a second, so this would most likely be deliberate.
4. **Accounts are taken over.** Exposed password hashes, unlimited password guesses and logins that survive logout make this easier.
5. **Orders are wrong.** The server accepts empty baskets, negative quantities and addresses with no street.

## What would change this to a Go

- All eight fixes above are in place, and their failing tests now pass.
- The full regression run shows no new Critical or High defects.
- Every Medium security finding has an owner and a fix date, as NFR-05 requires.
- URG has repeated the 200-user and spike tests on servers like its own.
- The AI assistant is left out of the launch until it has been tested.

## What was not tested

These gaps limit how far the results can be trusted.

- **AI assistant (WS7):** not built or tested. The brief made this optional.
- **iPhone app:** not run, because it needs a Mac.
- **React Native app:** the brief names this version of the mobile app. The native Android version, 2.3.0, was tested instead.
- **URG’s real servers:** HTTPS, networks and production speed are not covered.
- **Admin functions:** the security tests did not cover them.
- **Mobile start-up target:** the brief refers to NFR-08 but does not define it, so 921 ms has no pass or fail.

## Defects found

Testing found 31 defects. None has been fixed and retested yet. Jira uses the prefix API-DEF for D-01 to D-11. Full steps are in Jira and in the linked reports: [API](https://github.com/Letha456/project-sentinel/blob/main/ws3-api-tests/api-findings.md), [security](https://github.com/Letha456/project-sentinel/blob/main/ws6-security/security-report.md), [performance](https://github.com/Letha456/project-sentinel/blob/main/ws5-performance/performance-report.md) and [mobile](https://github.com/Letha456/project-sentinel/blob/main/ws4-mobile-tests/mobile-findings.md).

| ID | Defect | Severity | Proven by | Jira |
| --- | --- | --- | --- | --- |
| D-01 (SEC-01) | A customer can read another customer’s basket | Critical | TC-API-32 | TES-761 |
| D-02 | A customer can change another customer’s basket | Critical | TC-API-35 | TES-762 |
| D-03 | A customer can order from another customer’s basket | Critical | TC-API-38 | TES-763 |
| SEC-07 | Product search is open to SQL injection | Critical | ZAP full scan | To add |
| PERF-01 (SEC-05) | Non-stop review requests crash the store | Critical | Bottleneck runs 1 and 2 | To add |
| D-04 | The logout response exposes the password hash | High | TC-API-37 | TES-764 |
| D-05 (SEC-02) | The login token contains the password hash | High | TC-API-36 | TES-765 |
| SEC-03 (SEC-DEF-01) | The login still works after logging out | High | Security checks | TES-776 |
| SEC-04 (SEC-DEF-02) | Anyone can post reviews under any name | High | Security checks | TES-777 |
| SEC-06 (SEC-DEF-03) | A folder of internal files is public | High | Security checks | TES-778 |
| MB-DEF-02 | The mobile app accepts any login | High | TC-MB-11 | TES-760 |
| D-06 | An empty basket can be ordered | Medium | TC-API-19 | TES-766 |
| D-07 | The basket accepts a quantity of 0 or below | Medium | TC-API-25, 26 | TES-767 |
| D-08 | Password length is not enforced | Medium | TC-API-20, 23 | TES-768 |
| D-09 | An invalid email address is accepted | Medium | TC-API-16 | TES-769 |
| D-10 | An address is saved with missing fields | Medium | TC-API-18 | TES-770 |
| MB-DEF-01 | The mobile quantity can drop to 0 | Medium | TC-MB-06 | TES-759 |
| SOAK-MEM | Memory keeps growing during a 2-hour soak | Medium | Soak test | To add |
| ASVS-2.1.1 | Passwords shorter than 12 characters are accepted | Medium | Security checks | To add |
| D-11 | Server errors appear instead of clear refusals | Low | TC-API-17, 30 | TES-771 |
| ASVS-14.4.4 | Live-update responses do not send `nosniff` | Low | Security checks | To add |
| SEC-DEF-04 | Login is open to SQL injection | To add | Manual check | TES-780 |
| EXP-DEF-01 | The same account forks into different versions | To add | Manual testing | TES-359 |
| EXP-DEF-02 | An order can be placed without an address | To add | Manual testing | TES-398 |
| EXP-DEF-03 | The basket total displays incorrectly | To add | Manual testing | TES-399 |
| EXP-DEF-04 | The phone number in an address is not handled correctly | To add | Manual testing | TES-416 |
| EXP-DEF-05 | Email addresses are treated as case-sensitive | To add | Manual testing | TES-772 |
| EXP-DEF-07 | The password counters show a wrong maximum | To add | Manual testing | TES-795 |
| EXP-DEF-08 | An account can be registered with only spaces in a field | To add | Manual testing | TES-796 |
| EXP-DEF-09 | Registration accepts very weak passwords | To add | Manual testing | TES-794 |
| EXP-DEF-10 | No lockout, delay or warning after repeated wrong passwords | To add | Manual testing | TES-797 |

## AI use

Claude assited in structuring all my findings in a more presentable format for this document.


