# project-sentinel
Full Independent test pack for the URG e-commerce platform (Project sentinel) which includes tests for web UI, API, mobile, performance and security testing, with CI

## Run the tests

You need Node.js 22 or later, and Docker.

| Command | What it runs |
|---|---|
| `node run-tests.mjs ui` | UI tests on three browsers |
| `node run-tests.mjs api` | Postman collection and code-based API tests |

## Workstreams

| Folder | Workstream |
|---|---|
| [ws2-ui-automation](ws2-ui-automation/README.md) | WS2 Web UI automation and CI |
| [ws3-api-tests](ws3-api-tests/README.md) | WS3 API testing |
| [ws4-mobile-tests](ws4-mobile-tests/README.md) | WS4 Mobile testing |
| [ws5-performance](ws5-performance/README.md) | WS5 Performance testing |
| [ws6-security](ws6-security/README.md) | WS6 Security testing |

Run these tests only against your own local copy of the store.
