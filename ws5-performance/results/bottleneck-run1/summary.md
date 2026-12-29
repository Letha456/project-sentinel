# bottleneck test results

Finished: 2026-12-29T09:38:45.082Z  
Shop: Juice Shop 20.5.0, local copy  
Computer: Intel(R) Core(TM) Ultra 7 355, 8 logical processors, 15 GB memory, win32

## All stages

| Stage | Requests per second | Average | p95 | Login, basket, checkout p95 | Errors | Shop CPU (100% = one core) | Highest memory |
|---|---|---|---|---|---|---|---|
| full-list-1-users | 88.9 | 11 ms | 15 ms | - | 0.00% | 97% | 279 MB |
| full-list-5-users | 85.0 | 58 ms | 81 ms | - | 0.00% | 96% | 294 MB |
| full-list-10-users | 87.0 | 113 ms | 142 ms | - | 0.00% | 100% | 479 MB |
| full-list-25-users | 81.1 | 303 ms | 378 ms | - | 0.00% | 103% | 574 MB |
| full-list-50-users | 81.7 | 600 ms | 725 ms | - | 0.00% | 103% | 676 MB |
| one-product-50-users | 88.7 | 552 ms | 650 ms | - | 0.00% | 103% | 683 MB |
| reviews-50-users | 166.2 | 260 ms | 604 ms | - | 13.20% | 218% | 2496 MB |

## Failed requests

| Request (response code) | Times |
|---|---|
| Bottleneck - Product reviews (Non HTTP response code: org.apache.http.NoHttpResponseException) | 751 |
