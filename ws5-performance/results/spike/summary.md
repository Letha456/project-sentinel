# spike test results

Finished: 2026-12-28T23:46:31.199Z  
Shop: Juice Shop 20.5.0, local copy  
Computer: Intel(R) Core(TM) Ultra 7 355, 8 logical processors, 15 GB memory, win32

## 20-to-400-users

| What | Limit | Measured | Requests | Result |
|---|---|---|---|---|
| Search and listing p95 | under 800 ms | 18 ms | 4432 | Within limit |
| Login, basket and checkout p95 | under 1500 ms | 35 ms | 120 | Within limit |
| Login, basket and checkout errors | under 1% | 0.00% | 120 | Within limit |

| Request | Requests | Average | p95 | Slowest | Errors |
|---|---|---|---|---|---|
| Basket - Add product | 8 | 27 ms | 38 ms | 38 ms | 0.00% |
| Basket - Remove product | 4 | 32 ms | 33 ms | 33 ms | 0.00% |
| Basket - View basket | 8 | 17 ms | 23 ms | 23 ms | 0.00% |
| Browse - Open product reviews | 1535 | 8 ms | 12 ms | 260 ms | 0.00% |
| Browse - View all products | 1813 | 10 ms | 19 ms | 241 ms | 0.00% |
| Browse - View stock levels | 263 | 19 ms | 34 ms | 106 ms | 0.00% |
| Checkout - Choose address | 4 | 8 ms | 13 ms | 13 ms | 0.00% |
| Checkout - Choose card | 4 | 7 ms | 9 ms | 9 ms | 0.00% |
| Checkout - Place order | 4 | 154 ms | 442 ms | 442 ms | 0.00% |
| Log in | 88 | 11 ms | 18 ms | 46 ms | 0.00% |
| Search - Open product reviews | 391 | 8 ms | 13 ms | 106 ms | 0.00% |
| Search - Search for a product | 430 | 10 ms | 16 ms | 137 ms | 0.00% |

## Minute by minute

The rush starts at minute 3 and everyone has arrived by minute 4. The crowd leaves at minute 6. NFR-04 allows 5 minutes to get search and listing p95 back under 800 ms.

| Minutes | Requests | Search and listing p95 | Login, basket, checkout p95 | Errors | Shop memory | Shop CPU (100% = one core) |
|---|---|---|---|---|---|---|
| 0-1 | 81 | 17 ms | 12 ms | 0.00% | 281 MB | 2% |
| 1-2 | 80 | 15 ms | - | 0.00% | 224 MB | 3% |
| 2-3 | 81 | 14 ms | - | 0.00% | 197 MB | 3% |
| 3-4 | 927 | 24 ms | 21 ms | 0.00% | 239 MB | 17% |
| 4-5 | 1588 | 18 ms | 442 ms | 0.00% | 291 MB | 28% |
| 5-6 | 1345 | 16 ms | 60 ms | 0.00% | 317 MB | 24% |
| 6-7 | 77 | 19 ms | - | 0.00% | 214 MB | 3% |
| 7-8 | 80 | 15 ms | - | 0.00% | 208 MB | 3% |
| 8-9 | 77 | 16 ms | - | 0.00% | 214 MB | 2% |
| 9-10 | 84 | 16 ms | 35 ms | 0.00% | 234 MB | 3% |
| 10-11 | 67 | 18 ms | 59 ms | 0.00% | 236 MB | 2% |
| 11-12 | 65 | 18 ms | 11 ms | 0.00% | 237 MB | 2% |

## Failed requests

None.
