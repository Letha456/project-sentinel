# Flakiness report (D4.3)

**Status: not measured yet.** Replace this file with the report from GitHub Actions.

1. Merge `ui-flakiness.yml` into `main`. GitHub only shows the **Run workflow** button for workflows on the default branch.
2. In GitHub, open **Actions > UI flakiness check (20 runs) > Run workflow**.
3. When it finishes, download the `flakiness-report` file from the bottom of the run page.
4. Replace this file with it. Keep the link to the run, because it is the evidence.

## What it does

It runs all 84 tests 20 times on the same commit. Each run gets a fresh machine and a fresh Juice Shop.
The target is under 2% flaky. Retries are set to 0, so no failure is hidden.

The 20 runs are 20 jobs inside one GitHub Actions run. The nightly and pull request history is extra evidence.
