# soak test results

Finished: 2026-12-29T06:52:08.865Z  
Shop: Juice Shop 20.5.0, local copy  
Computer: Intel(R) Core(TM) Ultra 7 355, 8 logical processors, 15 GB memory, win32

## 120-users

| What | Limit | Measured | Requests | Result |
|---|---|---|---|---|
| Search and listing p95 | under 800 ms | 14 ms | 53173 | Within limit |
| Login, basket and checkout p95 | under 1500 ms | 61 ms | 2532 | Within limit |
| Login, basket and checkout errors | under 1% | 0.00% | 2532 | Within limit |

| Request | Requests | Average | p95 | Slowest | Errors |
|---|---|---|---|---|---|
| Basket - Add product | 526 | 30 ms | 56 ms | 608 ms | 0.00% |
| Basket - Remove product | 302 | 45 ms | 71 ms | 2138 ms | 0.00% |
| Basket - View basket | 524 | 17 ms | 23 ms | 174 ms | 0.00% |
| Browse - Open product reviews | 19510 | 8 ms | 13 ms | 85 ms | 0.00% |
| Browse - View all products | 21583 | 10 ms | 15 ms | 2098 ms | 0.00% |
| Browse - View stock levels | 1584 | 16 ms | 25 ms | 49 ms | 0.00% |
| Checkout - Choose address | 219 | 8 ms | 15 ms | 60 ms | 0.00% |
| Checkout - Choose card | 217 | 8 ms | 16 ms | 39 ms | 0.00% |
| Checkout - Place order | 216 | 62 ms | 85 ms | 372 ms | 0.00% |
| Log in | 528 | 11 ms | 16 ms | 42 ms | 0.00% |
| Search - Open product reviews | 5243 | 8 ms | 13 ms | 68 ms | 0.00% |
| Search - Search for a product | 5253 | 9 ms | 14 ms | 560 ms | 0.00% |

## Over time

| Minutes | Requests | Search and listing p95 | Login, basket, checkout p95 | Errors | Shop memory | Shop CPU (100% = one core) |
|---|---|---|---|---|---|---|
| 0-10 | 4498 | 15 ms | 99 ms | 0.00% | 280 MB | 9% |
| 10-20 | 4603 | 15 ms | 56 ms | 0.00% | 291 MB | 9% |
| 20-30 | 4613 | 15 ms | 60 ms | 0.00% | 284 MB | 9% |
| 30-40 | 4595 | 15 ms | 61 ms | 0.00% | 298 MB | 9% |
| 40-50 | 4646 | 14 ms | 58 ms | 0.00% | 303 MB | 9% |
| 50-60 | 4664 | 14 ms | 63 ms | 0.00% | 306 MB | 9% |
| 60-70 | 4592 | 15 ms | 62 ms | 0.00% | 309 MB | 9% |
| 70-80 | 4607 | 15 ms | 60 ms | 0.00% | 313 MB | 9% |
| 80-90 | 4596 | 14 ms | 59 ms | 0.00% | 315 MB | 9% |
| 90-100 | 4627 | 14 ms | 55 ms | 0.00% | 316 MB | 9% |
| 100-110 | 4655 | 14 ms | 63 ms | 0.00% | 318 MB | 9% |
| 110-120 | 4638 | 14 ms | 69 ms | 0.00% | 320 MB | 9% |
| 120-130 | 371 | 13 ms | 55 ms | 0.00% | 321 MB | 9% |

Memory trend after the first 15 minutes: **19.9 MB per hour**

## Failed requests

None.
