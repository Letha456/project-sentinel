# smoke test results

Finished: 2026-12-28T22:23:21.730Z  
Shop: Juice Shop 20.5.0, local copy  
Computer: Intel(R) Core(TM) Ultra 7 355, 8 logical processors, 15 GB memory, win32

## 4-users

| What | Limit | Measured | Requests | Result |
|---|---|---|---|---|
| Search and listing p95 | under 800 ms | 48 ms | 138 | Within limit |
| Login, basket and checkout p95 | under 1500 ms | 143 ms | 21 | Within limit |
| Login, basket and checkout errors | under 1% | 0.00% | 21 | Within limit |

| Request | Requests | Average | p95 | Slowest | Errors |
|---|---|---|---|---|---|
| Basket - Add product | 4 | 72 ms | 97 ms | 97 ms | 0.00% |
| Basket - Remove product | 2 | 121 ms | 124 ms | 124 ms | 0.00% |
| Basket - View basket | 4 | 74 ms | 96 ms | 96 ms | 0.00% |
| Browse - Open product reviews | 47 | 16 ms | 24 ms | 29 ms | 0.00% |
| Browse - View all products | 51 | 23 ms | 69 ms | 140 ms | 0.00% |
| Browse - View stock levels | 2 | 70 ms | 88 ms | 88 ms | 0.00% |
| Checkout - Choose address | 2 | 27 ms | 37 ms | 37 ms | 0.00% |
| Checkout - Choose card | 2 | 24 ms | 38 ms | 38 ms | 0.00% |
| Checkout - Place order | 2 | 460 ms | 777 ms | 777 ms | 0.00% |
| Log in | 5 | 62 ms | 120 ms | 120 ms | 0.00% |
| Search - Open product reviews | 19 | 16 ms | 33 ms | 33 ms | 0.00% |
| Search - Search for a product | 19 | 21 ms | 48 ms | 48 ms | 0.00% |

## Failed requests

None.
