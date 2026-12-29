// Compares the JUnit results of many runs and writes the flakiness report (D4.3).
//   node scripts/flakiness.mjs <folder with one sub-folder per run> <runs expected> > report.md
// Flaky means: the same test passed in some runs and failed in others.
// A test that fails in every run is not flaky. It points to a defect.
import fs from 'node:fs';
import path from 'node:path';

const [folder, expected = '20'] = process.argv.slice(2);
const LIMIT = 2; // percent, from the brief

const find = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
  const full = path.join(dir, entry.name);
  return entry.isDirectory() ? find(full) : entry.name === 'junit.xml' ? [full] : [];
});
const plain = (text) => text.replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

const files = find(folder).sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
const tests = new Map();
const runs = files.map((file) => {
  const name = path.relative(folder, file).split(path.sep)[0];
  const run = { name, passed: 0, failed: 0, skipped: 0, seconds: 0 };
  const xml = fs.readFileSync(file, 'utf8');
  run.seconds = Number(xml.match(/<testsuites[^>]*\stime="([\d.]+)"/)?.[1] ?? 0);
  for (const [, head, body] of xml.matchAll(/<testsuite\s([^>]*)>([\s\S]*?)<\/testsuite>/g)) {
    const project = head.match(/hostname="([^"]*)"/)?.[1];
    for (const [, attributes, inside = ''] of body.matchAll(/<testcase\s([^>]*?)(?:\/>|>([\s\S]*?)<\/testcase>)/g)) {
      const title = `[${project}] ${plain(attributes.match(/(?:^|\s)name="([^"]*)"/)[1])}`;
      const status = /<(failure|error)[\s>]/.test(inside) ? 'failed' : /<skipped/.test(inside) ? 'skipped' : 'passed';
      run[status]++;
      const test = tests.get(title) ?? { passed: 0, failed: 0 };
      if (status !== 'skipped') test[status]++;
      tests.set(title, test);
    }
  }
  return run;
});

const flaky = [...tests].filter(([, t]) => t.passed && t.failed);
const broken = [...tests].filter(([, t]) => !t.passed && t.failed);
const executions = runs.reduce((sum, r) => sum + r.passed + r.failed, 0);
const flakyFailures = flaky.reduce((sum, [, t]) => sum + t.failed, 0);
const rate = executions ? (flakyFailures / executions) * 100 : 0;
const incomplete = runs.length < Number(expected) || new Set(runs.map((r) => r.passed + r.failed + r.skipped)).size > 1;
const verdict = incomplete ? 'Incomplete' : rate < LIMIT ? 'Pass' : 'Fail';
const cell = (text) => text.replaceAll('|', '\\|');
const { GITHUB_SERVER_URL: server, GITHUB_REPOSITORY: repo, GITHUB_RUN_ID: runId, GITHUB_SHA: sha } = process.env;

console.log(`# Flakiness report (D4.3)

| | |
|---|---|
| **Verdict** | **${verdict}** (the limit is under ${LIMIT}%) |
| **Flakiness** | **${rate.toFixed(2)}%** (${flakyFailures} flaky failures in ${executions} test executions) |
| Runs with results | ${runs.length} of ${expected} |
| Different tests | ${tests.size} |
| Flaky tests | ${flaky.length} |
| Tests that failed in every run | ${broken.length} |
| Retries | 0, so no failure is hidden |
| Written on | ${new Date().toISOString()} |${runId ? `\n| Evidence | [GitHub Actions run](${server}/${repo}/actions/runs/${runId}), commit \`${sha.slice(0, 7)}\` |` : ''}
${incomplete ? '\n> **Incomplete:** some runs are missing, or did not run every test. Look at those runs before using this number.\n' : ''}
## How it is measured

Flakiness = failures of flaky tests / all test executions. A test is flaky if it passed in some runs and failed in others on the same code.

## Run history

| Run | Passed | Failed | Skipped | Duration |
|---|---|---|---|---|
${runs.map((r) => `| ${r.name} | ${r.passed} | ${r.failed} | ${r.skipped} | ${Math.round(r.seconds)} s |`).join('\n')}

## Flaky tests

${flaky.length ? `| Test | Passed | Failed |\n|---|---|---|\n${flaky.map(([n, t]) => `| ${cell(n)} | ${t.passed} | ${t.failed} |`).join('\n')}` : 'None.'}

## Tests that failed in every run

${broken.length ? broken.map(([n]) => `- ${n}`).join('\n') : 'None.'}`);
