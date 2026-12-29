// Turns raw results into summary.md. run.mjs calls it for you. To redo it:  node analyse.mjs load
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const LISTING = /^(Browse|Search) - /;                 // NFR-01: product search and listing
const BUYING = /^(Log in$|Basket - |Checkout - )/;     // NFR-02: login, basket and checkout
const LIMIT_LISTING = 800, LIMIT_BUYING = 1500, LIMIT_ERRORS = 1;

function readCsv(file) {
  const text = fs.readFileSync(file, 'utf8'), rows = [];
  let row = [], cell = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) { if (c !== '"') cell += c; else if (text[i + 1] === '"') { cell += '"'; i++; } else quoted = false; }
    else if (c === '"') quoted = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n') { row.push(cell.replace(/\r$/, '')); rows.push(row); row = []; cell = ''; }
    else cell += c;
  }
  const [head, ...body] = rows;
  return body.filter((r) => r.length === head.length).map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]])));
}

// p95: put all times in order, then take the one that 95% of them are at or below.
const p95 = (samples) => { const t = samples.map((s) => s.ms).sort((a, b) => a - b); return t.length ? t[Math.ceil(t.length * 0.95) - 1] : null; };
const average = (list) => (list.length ? list.reduce((a, b) => a + b, 0) / list.length : null);
const errorRate = (samples) => (samples.length ? samples.filter((s) => !s.ok).length / samples.length * 100 : null);
const show = (value, unit = '', digits = 0) => (value === null || Number.isNaN(value) ? '-' : `${value.toFixed(digits)}${unit}`);
const table = (head, rows) => [`| ${head.join(' | ')} |`, `|${head.map(() => '---').join('|')}|`, ...rows.map((r) => `| ${r.join(' | ')} |`)].join('\n');
const passFail = (value, limit) => (value === null ? '**No data**' : value < limit ? 'Within limit' : '**Over limit**');

function load(folder, stage) {
  const dir = path.join(folder, stage.name);
  const samples = readCsv(path.join(dir, 'results.jtl')).map((r) => ({ at: +r.timeStamp, ms: +r.elapsed, label: r.label, ok: r.success === 'true', code: r.responseCode }));
  const health = readCsv(path.join(dir, 'shop-health.csv')).map((r) => ({ at: +r.time, memory: +r.memoryMB, cpu: +r.cpuPercentOfOneCore }));
  const start = samples.reduce((m, s) => Math.min(m, s.at), Infinity), end = samples.reduce((m, s) => Math.max(m, s.at + s.ms), 0);
  return { ...stage, samples, health, start, perSecond: samples.length / ((end - start) / 1000), listing: samples.filter((s) => LISTING.test(s.label)), buying: samples.filter((s) => BUYING.test(s.label)) };
}

function perRequest({ samples }) {
  const labels = [...new Set(samples.map((s) => s.label))].sort();
  return table(['Request', 'Requests', 'Average', 'p95', 'Slowest', 'Errors'], labels.map((label) => {
    const own = samples.filter((s) => s.label === label);
    return [label, own.length, show(average(own.map((s) => s.ms)), ' ms'), show(p95(own), ' ms'), show(own.reduce((m, s) => Math.max(m, s.ms), 0), ' ms'), show(errorRate(own), '%', 2)];
  }));
}

function limits(stage) {
  return table(['What', 'Limit', 'Measured', 'Requests', 'Result'], [
    ['Search and listing p95', 'under 800 ms', show(p95(stage.listing), ' ms'), stage.listing.length, passFail(p95(stage.listing), LIMIT_LISTING)],
    ['Login, basket and checkout p95', 'under 1500 ms', show(p95(stage.buying), ' ms'), stage.buying.length, passFail(p95(stage.buying), LIMIT_BUYING)],
    ['Login, basket and checkout errors', 'under 1%', show(errorRate(stage.buying), '%', 2), stage.buying.length, passFail(errorRate(stage.buying), LIMIT_ERRORS)],
  ]);
}

function perPeriod(stage, minutes) {
  const size = minutes * 60000, count = Math.ceil((stage.samples.at(-1).at - stage.start) / size);
  return table(['Minutes', 'Requests', 'Search and listing p95', 'Login, basket, checkout p95', 'Errors', 'Shop memory', 'Shop CPU (100% = one core)'], Array.from({ length: count }, (_, i) => {
    const during = (x) => x.at >= stage.start + i * size && x.at < stage.start + (i + 1) * size;
    const all = stage.samples.filter(during), health = stage.health.filter(during);
    return [`${i * minutes}-${(i + 1) * minutes}`, all.length, show(p95(stage.listing.filter(during)), ' ms'), show(p95(stage.buying.filter(during)), ' ms'), show(errorRate(all), '%', 2), show(average(health.map((h) => h.memory)), ' MB'), show(average(health.map((h) => h.cpu)), '%')];
  }));
}

function perStage(stages) {
  return table(['Stage', 'Requests per second', 'Average', 'p95', 'Login, basket, checkout p95', 'Errors', 'Shop CPU (100% = one core)', 'Highest memory'], stages.map((s) => [
    s.name, show(s.perSecond, '', 1), show(average(s.samples.map((x) => x.ms)), ' ms'), show(p95(s.samples), ' ms'), show(p95(s.buying), ' ms'), show(errorRate(s.samples), '%', 2),
    show(average(s.health.map((h) => h.cpu)), '%'), show(s.health.length ? s.health.reduce((m, h) => Math.max(m, h.memory), 0) : null, ' MB'),
  ]));
}

// Straight line through the memory readings, skipping the first 15 minutes of warm-up.
function memoryGrowth({ health, start }) {
  const used = health.filter((h) => h.at > start + 15 * 60000);
  if (used.length < 10) return null;
  const x = average(used.map((h) => h.at)), y = average(used.map((h) => h.memory));
  return used.reduce((sum, h) => sum + (h.at - x) * (h.memory - y), 0) / used.reduce((sum, h) => sum + (h.at - x) ** 2, 0) * 3600000;
}

export function summarise(folder) {
  const info = JSON.parse(fs.readFileSync(path.join(folder, 'run-info.json'), 'utf8'));
  const stages = info.stages.map((stage) => load(folder, stage));
  const parts = [`# ${info.test} test results`, `Finished: ${info.finished}  \nShop: Juice Shop ${info.shopVersion}, local copy  \nComputer: ${info.computer}`];

  if (stages.length > 1) parts.push('## All stages', perStage(stages));
  if (info.test !== 'bottleneck') for (const stage of stages) parts.push(`## ${stage.name}`, limits(stage), perRequest(stage));
  if (info.test === 'load') parts.push('## Over time', perPeriod(stages[0], 5));
  if (info.test === 'spike') parts.push('## Minute by minute', 'The rush starts at minute 3 and everyone has arrived by minute 4. The crowd leaves at minute 6. NFR-04 allows 5 minutes to get search and listing p95 back under 800 ms.', perPeriod(stages[0], 1));
  if (info.test === 'soak') parts.push('## Over time', perPeriod(stages[0], 10), `Memory trend after the first 15 minutes: **${show(memoryGrowth(stages[0]), ' MB per hour', 1)}**`);

  const failed = {};
  for (const s of stages.flatMap((stage) => stage.samples)) if (!s.ok) { const key = `${s.label} (${s.code})`; failed[key] = (failed[key] ?? 0) + 1; }
  const errors = Object.values(failed).reduce((a, b) => a + b, 0);
  parts.push('## Failed requests', errors ? table(['Request (response code)', 'Times'], Object.entries(failed)) : 'None.');

  const text = `${parts.join('\n\n')}\n`;
  fs.writeFileSync(path.join(folder, 'summary.md'), text);
  return { text, errors };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(summarise(path.join(path.dirname(fileURLToPath(import.meta.url)), 'results', process.argv[2] ?? 'load')).text);
}
