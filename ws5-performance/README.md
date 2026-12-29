# WS5 Performance tests

Tests how the URG Web Store (OWASP Juice Shop 20.5.0) copes with many customers at once.
Run it only against your own local copy.

## Before the first run

1. Install Java 17 or later, Node.js 22 or later, and Apache JMeter 5.6.3.
2. Add a made-up test password to `user.properties` in JMeter's `bin` folder. It stays out of Git.
   ```
   urg_password=YourMadeUpPassword1
   ```
3. Start Juice Shop on `http://localhost:3000`.

If the script cannot find JMeter, set its folder first (PowerShell):
`$env:JMETER_HOME = "C:\jmeter\apache-jmeter-5.6.3"`

## Run a test

| Command | Time | What it does |
|---|---|---|
| `node run.mjs smoke` | 2 min | Checks that everything works |
| `node run.mjs load` | 21 min | 50 customers |
| `node run.mjs stress` | 32 min | 50, 100, 150, 200, then 400 customers |
| `node run.mjs spike` | 13 min | 20 customers, a sudden rush to 400, then back to 20 |
| `node run.mjs soak` | 2 h 2 min | 120 customers |
| `node run.mjs bottleneck` | 6 min | Pushes one page to its limit |

Restart Juice Shop before each test, so every test starts the same way.
The script creates the 100 test accounts and empties their baskets for you.

## Results

Each test saves these in `results/<test>/`:

- `summary.md`: the main numbers next to the NFR limits
- `<stage>/html-report/index.html`: JMeter's graphs
- `<stage>/results.jtl`: every single request
- `<stage>/shop-health.csv`: the shop's memory and CPU every 5 seconds

## Files

| File | Purpose |
|---|---|
| `workload-model.md` | Why we use these numbers of customers |
| `urg-performance.jmx` | The four customer journeys and the spike crowd |
| `urg-bottleneck.jmx` | The bottleneck experiment |
| `setup-accounts.jmx` | Creates the test accounts |
| `users.csv`, `products.csv`, `search-words.csv` | Test data |
| `run.mjs` | Runs a test from start to finish |
| `analyse.mjs` | Works out p95 and errors, and writes `summary.md` |

## AI use

Claude wrote these scripts and this README.
How I checked them: _(write what you checked yourself)_
