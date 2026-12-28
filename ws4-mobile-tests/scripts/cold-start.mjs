import { execSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';

const PKG = 'com.saucelabs.mydemoapp.android';
const RUNS = Number(process.argv[2] ?? 10);
const ADB = process.env.ADB ?? 'adb';

const run = (cmd) => execSync(cmd, { stdio: ['ignore', 'pipe', 'pipe'] }).toString();

const launcher = run(`"${ADB}" shell cmd package resolve-activity --brief ${PKG}`).trim().split(/\r?\n/).pop().trim();
console.log(`Launching: ${launcher}`);

const measure = () => {
  run(`"${ADB}" shell am force-stop ${PKG}`);
  execSync('ping -n 2 127.0.0.1 > nul', { shell: 'cmd.exe' });
  const out = run(`"${ADB}" shell am start -W -n ${launcher}`);
  const total = /TotalTime:\s*(\d+)/.exec(out);
  const wait = /WaitTime:\s*(\d+)/.exec(out);
  return { total: total ? Number(total[1]) : null, wait: wait ? Number(wait[1]) : null };
};

const results = [];
for (let i = 1; i <= RUNS; i++) {
  const r = measure();
  results.push(r);
  console.log(`Run ${i}: TotalTime ${r.total} ms, WaitTime ${r.wait} ms`);
}

const totals = results.map((r) => r.total).filter((n) => n != null);
const avg = Math.round(totals.reduce((a, b) => a + b, 0) / totals.length);
console.log(`\nRuns: ${totals.length} | min ${Math.min(...totals)} ms | avg ${avg} ms | max ${Math.max(...totals)} ms`);

mkdirSync('reports/performance', { recursive: true });
const csv = ['run,totalTime_ms,waitTime_ms', ...results.map((r, i) => `${i + 1},${r.total},${r.wait}`), `,avg,${avg}`].join('\n');
writeFileSync('reports/performance/cold-start.csv', csv);
console.log('Saved reports/performance/cold-start.csv');