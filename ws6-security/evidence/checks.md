# Security check evidence

Run: 2026-12-29T15:17:19.595Z
Shop: Juice Shop 20.5.0, local copy

sipho and lesedi are test customers made for this run. Tokens and hashes are hidden.

| ID | Check | What was sent | Expected | Actual | Result |
|---|---|---|---|---|---|
| SEC-01 | One customer can open another customer's basket | GET /rest/basket/8 with lesedi's token (this is sipho's basket) | 403 Forbidden | 200, and lesedi sees sipho's items: Apple Juice (1000ml) | **CONFIRMED** |
| SEC-02 | The login token contains the password hash | Read the middle part of sipho's own login token | No password data in the token | Password hash found: c49d9d...(hidden). It is plain MD5 with no salt | **CONFIRMED** |
| SEC-03 | The login token still works after logging out | Log sipho out, then GET /api/Addresss with her old token | 401 Unauthorized | 200 with the old token (a fake token gets 401, logout call returned 200) | **CONFIRMED** |
| SEC-04 | Anyone can post a review under any name, without logging in | PUT /rest/products/6/reviews with no token | 401 Unauthorized | 201, and the review is shown as written by not-me@example.com | **CONFIRMED** |
| SEC-06 | A folder with internal files is open to everyone | GET /ftp with no token (file names only, no files opened) | 401, 403 or 404 | 200, listing 10 files, such as acquisitions.md, announcement_encrypted.md, coupons_2013.md.bak | **CONFIRMED** |
| ASVS 2.1.1 | Passwords must have at least 12 characters | Register with a 5-character password | Refused | 201, account created | **FAIL** |
| ASVS 3.3.1 | Logging out must end the session | Same check as SEC-03 | 401 Unauthorized | 200 | **FAIL** |
| ASVS 4.2.1 | Customers must not reach each other's records | Same check as SEC-01 | 403 Forbidden | 200 | **FAIL** |
| ASVS 14.4.4 | Responses must send X-Content-Type-Options: nosniff | GET /, /rest/products/search?q=, /api/Quantitys/, /rest/admin/application-version, /api/Addresss, /main.js, /socket.io/?EIO=4&transport=polling | Header on every response | Missing on /socket.io/?EIO=4&transport=polling | **FAIL** |
| ASVS 9.1.1 | All connections must use HTTPS | Look at the address of the test shop | HTTPS | The local test copy uses http://localhost. Only the real URG server can be checked | **NOT APPLICABLE** |
