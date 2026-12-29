# load test results

Finished: 2026-12-29T00:11:47.076Z  
Shop: Juice Shop 20.5.0, local copy  
Computer: Intel(R) Core(TM) Ultra 7 355, 8 logical processors, 15 GB memory, win32

## 50-users

| What | Limit | Measured | Requests | Result |
|---|---|---|---|---|
| Search and listing p95 | under 800 ms | 27 ms | 3601 | Within limit |
| Login, basket and checkout p95 | under 1500 ms | 142 ms | 154 | Within limit |
| Login, basket and checkout errors | under 1% | 0.00% | 154 | Within limit |

| Request | Requests | Average | p95 | Slowest | Errors |
|---|---|---|---|---|---|
| Basket - Add product | 30 | 56 ms | 106 ms | 109 ms | 0.00% |
| Basket - Remove product | 18 | 82 ms | 230 ms | 230 ms | 0.00% |
| Basket - View basket | 30 | 29 ms | 67 ms | 78 ms | 0.00% |
| Browse - Open product reviews | 1314 | 12 ms | 23 ms | 50 ms | 0.00% |
| Browse - View all products | 1459 | 15 ms | 28 ms | 89 ms | 0.00% |
| Browse - View stock levels | 120 | 28 ms | 64 ms | 126 ms | 0.00% |
| Checkout - Choose address | 12 | 9 ms | 12 ms | 12 ms | 0.00% |
| Checkout - Choose card | 12 | 13 ms | 28 ms | 28 ms | 0.00% |
| Checkout - Place order | 12 | 150 ms | 257 ms | 257 ms | 0.00% |
| Log in | 40 | 19 ms | 35 ms | 46 ms | 0.00% |
| Search - Open product reviews | 352 | 12 ms | 23 ms | 95 ms | 0.00% |
| Search - Search for a product | 356 | 14 ms | 27 ms | 72 ms | 0.00% |

## Over time

| Minutes | Requests | Search and listing p95 | Login, basket, checkout p95 | Errors | Shop memory | Shop CPU (100% = one core) |
|---|---|---|---|---|---|---|
| 0-5 | 911 | 16 ms | 46 ms | 0.00% | 253 MB | 5% |
| 5-10 | 961 | 23 ms | 87 ms | 0.00% | 243 MB | 7% |
| 10-15 | 964 | 30 ms | 230 ms | 0.00% | 288 MB | 10% |
| 15-20 | 919 | 31 ms | 142 ms | 0.00% | 271 MB | 10% |

## Failed requests

None.
