# WS6 Security tests

Use these only on your own local Juice Shop (20.5.0). You need Node.js 22 or later and Docker.

1. Start Juice Shop on `http://localhost:3000`.
2. Run a check from this folder:

| Command | Time | What it does |
|---|---|---|
| `node checks.mjs` | A few seconds | Proves the main findings and checks five ASVS controls |
| `node zap-scan.mjs baseline` | About 5 minutes | ZAP looks around without attacking |
| `node zap-scan.mjs full` | Up to about 40 minutes | ZAP logs in as a test customer and attacks the shop |

Restart Juice Shop after the full scan, because it leaves junk data behind.

The results are in `evidence/` and `zap/`. The conclusions are in [security-report.md](security-report.md).
