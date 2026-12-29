# bottleneck test results

Finished: 2026-12-29T09:58:49.864Z  
Shop: Juice Shop 20.5.0, local copy  
Computer: Intel(R) Core(TM) Ultra 7 355, 8 logical processors, 15 GB memory, win32

## All stages

| Stage | Requests per second | Average | p95 | Login, basket, checkout p95 | Errors | Shop CPU (100% = one core) | Highest memory |
|---|---|---|---|---|---|---|---|
| full-list-1-users | 89.0 | 11 ms | 15 ms | - | 0.00% | 96% | 281 MB |
| full-list-5-users | 88.4 | 56 ms | 76 ms | - | 0.00% | 97% | 299 MB |
| full-list-10-users | 88.3 | 111 ms | 142 ms | - | 0.00% | 101% | 486 MB |
| full-list-25-users | 83.1 | 295 ms | 354 ms | - | 0.00% | 103% | 578 MB |
| full-list-50-users | 82.5 | 594 ms | 709 ms | - | 0.00% | 103% | 676 MB |
| one-product-50-users | 91.7 | 534 ms | 639 ms | - | 0.00% | 104% | 682 MB |
| reviews-50-users | 163.0 | 272 ms | 766 ms | - | 9.35% | 211% | 2482 MB |

## Failed requests

| Request (response code) | Times |
|---|---|
| Bottleneck - Product reviews (Non HTTP response code: org.apache.http.NoHttpResponseException) | 509 |
