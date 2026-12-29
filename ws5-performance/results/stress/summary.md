# stress test results

Finished: 2026-12-28T23:30:25.749Z  
Shop: Juice Shop 20.5.0, local copy  
Computer: Intel(R) Core(TM) Ultra 7 355, 8 logical processors, 15 GB memory, win32

## All stages

| Stage | Requests per second | Average | p95 | Login, basket, checkout p95 | Errors | Shop CPU (100% = one core) | Highest memory |
|---|---|---|---|---|---|---|---|
| 50-users | 3.1 | 31 ms | 72 ms | 142 ms | 0.00% | 16% | 289 MB |
| 100-users | 6.1 | 9 ms | 15 ms | 49 ms | 0.00% | 8% | 290 MB |
| 150-users | 9.1 | 9 ms | 16 ms | 59 ms | 0.00% | 10% | 297 MB |
| 200-users | 12.1 | 9 ms | 16 ms | 56 ms | 0.00% | 13% | 304 MB |
| 400-users | 24.2 | 9 ms | 18 ms | 59 ms | 0.00% | 25% | 313 MB |

## 50-users

| What | Limit | Measured | Requests | Result |
|---|---|---|---|---|
| Search and listing p95 | under 800 ms | 68 ms | 1008 | Within limit |
| Login, basket and checkout p95 | under 1500 ms | 142 ms | 51 | Within limit |
| Login, basket and checkout errors | under 1% | 0.00% | 51 | Within limit |

| Request | Requests | Average | p95 | Slowest | Errors |
|---|---|---|---|---|---|
| Basket - Add product | 10 | 70 ms | 112 ms | 112 ms | 0.00% |
| Basket - Remove product | 6 | 101 ms | 142 ms | 142 ms | 0.00% |
| Basket - View basket | 10 | 75 ms | 126 ms | 126 ms | 0.00% |
| Browse - Open product reviews | 371 | 24 ms | 36 ms | 94 ms | 0.00% |
| Browse - View all products | 408 | 31 ms | 70 ms | 96 ms | 0.00% |
| Browse - View stock levels | 31 | 73 ms | 113 ms | 122 ms | 0.00% |
| Checkout - Choose address | 4 | 15 ms | 17 ms | 17 ms | 0.00% |
| Checkout - Choose card | 4 | 14 ms | 17 ms | 17 ms | 0.00% |
| Checkout - Place order | 4 | 327 ms | 883 ms | 883 ms | 0.00% |
| Log in | 13 | 40 ms | 81 ms | 81 ms | 0.00% |
| Search - Open product reviews | 98 | 23 ms | 36 ms | 47 ms | 0.00% |
| Search - Search for a product | 100 | 30 ms | 63 ms | 77 ms | 0.00% |

## 100-users

| What | Limit | Measured | Requests | Result |
|---|---|---|---|---|
| Search and listing p95 | under 800 ms | 14 ms | 2016 | Within limit |
| Login, basket and checkout p95 | under 1500 ms | 49 ms | 101 | Within limit |
| Login, basket and checkout errors | under 1% | 0.00% | 101 | Within limit |

| Request | Requests | Average | p95 | Slowest | Errors |
|---|---|---|---|---|---|
| Basket - Add product | 20 | 17 ms | 27 ms | 71 ms | 0.00% |
| Basket - Remove product | 11 | 30 ms | 42 ms | 42 ms | 0.00% |
| Basket - View basket | 20 | 16 ms | 22 ms | 22 ms | 0.00% |
| Browse - Open product reviews | 737 | 7 ms | 9 ms | 41 ms | 0.00% |
| Browse - View all products | 822 | 9 ms | 12 ms | 58 ms | 0.00% |
| Browse - View stock levels | 62 | 17 ms | 25 ms | 51 ms | 0.00% |
| Checkout - Choose address | 8 | 8 ms | 15 ms | 15 ms | 0.00% |
| Checkout - Choose card | 8 | 7 ms | 11 ms | 11 ms | 0.00% |
| Checkout - Place order | 8 | 52 ms | 67 ms | 67 ms | 0.00% |
| Log in | 26 | 11 ms | 17 ms | 18 ms | 0.00% |
| Search - Open product reviews | 196 | 7 ms | 11 ms | 15 ms | 0.00% |
| Search - Search for a product | 199 | 8 ms | 15 ms | 22 ms | 0.00% |

## 150-users

| What | Limit | Measured | Requests | Result |
|---|---|---|---|---|
| Search and listing p95 | under 800 ms | 14 ms | 3011 | Within limit |
| Login, basket and checkout p95 | under 1500 ms | 59 ms | 148 | Within limit |
| Login, basket and checkout errors | under 1% | 0.00% | 148 | Within limit |

| Request | Requests | Average | p95 | Slowest | Errors |
|---|---|---|---|---|---|
| Basket - Add product | 30 | 30 ms | 72 ms | 80 ms | 0.00% |
| Basket - Remove product | 17 | 32 ms | 64 ms | 64 ms | 0.00% |
| Basket - View basket | 29 | 16 ms | 21 ms | 22 ms | 0.00% |
| Browse - Open product reviews | 1110 | 7 ms | 11 ms | 33 ms | 0.00% |
| Browse - View all products | 1219 | 9 ms | 14 ms | 48 ms | 0.00% |
| Browse - View stock levels | 92 | 16 ms | 24 ms | 28 ms | 0.00% |
| Checkout - Choose address | 12 | 7 ms | 14 ms | 14 ms | 0.00% |
| Checkout - Choose card | 12 | 7 ms | 12 ms | 12 ms | 0.00% |
| Checkout - Place order | 10 | 61 ms | 99 ms | 99 ms | 0.00% |
| Log in | 38 | 11 ms | 16 ms | 19 ms | 0.00% |
| Search - Open product reviews | 291 | 7 ms | 12 ms | 16 ms | 0.00% |
| Search - Search for a product | 299 | 9 ms | 14 ms | 30 ms | 0.00% |

## 200-users

| What | Limit | Measured | Requests | Result |
|---|---|---|---|---|
| Search and listing p95 | under 800 ms | 14 ms | 3997 | Within limit |
| Login, basket and checkout p95 | under 1500 ms | 56 ms | 202 | Within limit |
| Login, basket and checkout errors | under 1% | 0.00% | 202 | Within limit |

| Request | Requests | Average | p95 | Slowest | Errors |
|---|---|---|---|---|---|
| Basket - Add product | 40 | 22 ms | 34 ms | 38 ms | 0.00% |
| Basket - Remove product | 23 | 28 ms | 43 ms | 45 ms | 0.00% |
| Basket - View basket | 40 | 16 ms | 21 ms | 28 ms | 0.00% |
| Browse - Open product reviews | 1471 | 7 ms | 10 ms | 39 ms | 0.00% |
| Browse - View all products | 1618 | 9 ms | 14 ms | 45 ms | 0.00% |
| Browse - View stock levels | 122 | 16 ms | 23 ms | 30 ms | 0.00% |
| Checkout - Choose address | 16 | 7 ms | 18 ms | 18 ms | 0.00% |
| Checkout - Choose card | 16 | 7 ms | 16 ms | 16 ms | 0.00% |
| Checkout - Place order | 15 | 63 ms | 119 ms | 119 ms | 0.00% |
| Log in | 52 | 11 ms | 17 ms | 21 ms | 0.00% |
| Search - Open product reviews | 389 | 7 ms | 9 ms | 20 ms | 0.00% |
| Search - Search for a product | 397 | 8 ms | 15 ms | 51 ms | 0.00% |

## 400-users

| What | Limit | Measured | Requests | Result |
|---|---|---|---|---|
| Search and listing p95 | under 800 ms | 16 ms | 8026 | Within limit |
| Login, basket and checkout p95 | under 1500 ms | 59 ms | 396 | Within limit |
| Login, basket and checkout errors | under 1% | 0.00% | 396 | Within limit |

| Request | Requests | Average | p95 | Slowest | Errors |
|---|---|---|---|---|---|
| Basket - Add product | 80 | 25 ms | 44 ms | 59 ms | 0.00% |
| Basket - Remove product | 45 | 34 ms | 57 ms | 96 ms | 0.00% |
| Basket - View basket | 79 | 17 ms | 28 ms | 56 ms | 0.00% |
| Browse - Open product reviews | 2945 | 7 ms | 9 ms | 31 ms | 0.00% |
| Browse - View all products | 3266 | 9 ms | 18 ms | 63 ms | 0.00% |
| Browse - View stock levels | 244 | 17 ms | 30 ms | 72 ms | 0.00% |
| Checkout - Choose address | 32 | 9 ms | 31 ms | 32 ms | 0.00% |
| Checkout - Choose card | 32 | 9 ms | 31 ms | 57 ms | 0.00% |
| Checkout - Place order | 31 | 65 ms | 90 ms | 106 ms | 0.00% |
| Log in | 97 | 11 ms | 23 ms | 26 ms | 0.00% |
| Search - Open product reviews | 778 | 7 ms | 9 ms | 17 ms | 0.00% |
| Search - Search for a product | 793 | 9 ms | 17 ms | 57 ms | 0.00% |

## Failed requests

None.
