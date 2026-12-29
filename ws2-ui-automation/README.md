# WS2 UI automation (D4.1)

Automated browser tests for the URG Web Store (OWASP Juice Shop 20.5.0), written with Playwright and TypeScript.
There are 22 tests and 6 Gherkin scenarios. Each one runs on Chromium, Firefox and WebKit, so a full run is 84 tests.

## Run everything with one command

You need [Node.js 22 or later](https://nodejs.org) and [Docker Desktop](https://www.docker.com/products/docker-desktop/), with Docker running.
From the top folder of the repository:

```
node run-tests.mjs ui
```

This starts Juice Shop, installs the packages and browsers, runs all the tests, and stops Juice Shop again.
If Juice Shop is already running on `http://localhost:3000`, it uses that one and leaves it running.
The first run takes longer, because it downloads Juice Shop and the browsers.

## Run it step by step

Start Juice Shop first: `docker run --rm -p 3000:3000 bkimminich/juice-shop:v20.5.0`.
Then, in this folder:

| Command | What it does |
|---|---|
| `npm ci` | Installs the packages (once) |
| `npx playwright install` | Installs the browsers (once) |
| `npm test` | Runs everything |
| `npm run test:chromium` | Runs on Chromium only, which is faster |
| `npm test -- --grep "@R6"` | Runs the tests for one risk |
| `npm run report` | Opens the last HTML report |

To test a different address, set `BASE_URL`. In PowerShell: `$env:BASE_URL = "http://localhost:4000"`.

## If a test fails

Open the report with `npm run report`. Every failure has a screenshot and a trace, which replays the test step by step.

| Message | Fix |
|---|---|
| `ECONNREFUSED` or `ERR_CONNECTION_REFUSED` | Juice Shop is not running |
| `We are out of stock!` | Restart Juice Shop, because the tests bought all the apple juice |
| `Executable doesn't exist` | Run `npx playwright install` |

## Folders

| Folder | What is in it |
|---|---|
| `tests/` | The tests |
| `features/`, `steps/` | The Gherkin scenarios and the code behind each step |
| `pages/` | Page objects: where things are on each page |
| `testSetUps/` | Starting points made through the API: a new user, a logged-in user, a full basket |
| `data/` | Test data. Every user is new and random |
| `scripts/` | The flakiness calculation |
| `docs/` | The documents below |

## Documents

- [Architecture decision record](docs/adr-001-ui-framework.md) (D4.1)
- [Flakiness report](docs/flakiness-report.md) (D4.3)
- [Coverage map](docs/coverage-map.md) (D4.4)

## In CI (D4.2)

| Workflow | When | What it does |
|---|---|---|
| `ui-automation-tests.yml` | Every pull request, every push to `main`, and every night | Runs all 84 tests and saves the report |
| `ui-flakiness.yml` | When you start it by hand | Runs all 84 tests 20 times and writes the flakiness report |

## AI use

Claude wrote this README, the documents in `docs/`, `run-tests.mjs`, and the flakiness script and workflow.
AI help with the tests and page objects: _(write what you used)_
How I checked it: _(write what you checked yourself)_
