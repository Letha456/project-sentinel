// Runs one performance test from start to finish:  node run.mjs load
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { summarise } from './analyse.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const SHOP = 'http://localhost:3000'; // your own local shop only
const wait = (ms) => new Promise((done) => setTimeout(done, ms));
const stop = (message) => { console.error(`\nSTOPPED: ${message}\n`); process.exit(1); };

// ---------- The tests ----------
const HUMAN = { think_min: 10000, think_range: 10000, sessions_per_minute: 0.1818 }; // 60 / 330 seconds
// Client's journey mix: browse 60%, search 20%, basket 12%, checkout 8%
const mix = (total) => {
  const search = Math.round(total * 0.2), basket = Math.round(total * 0.12), checkout = Math.round(total * 0.08);
  return { browse_users: total - search - basket - checkout, search_users: search, basket_users: basket, checkout_users: checkout };
};
const crowd = (total) => Object.fromEntries(Object.entries(mix(total)).map(([k, v]) => [`spike_${k}`, v]));
const PLAN = 'urg-performance.jmx', LIMIT = 'urg-bottleneck.jmx';

const TESTS = {
  smoke: [{ name: '4-users', users: 4, props: { duration: 60 } }],
  load: [{ name: '50-users', users: 50, props: { ...HUMAN, ...mix(50), rampup: 60, duration: 1200 } }],
  stress: [50, 100, 150, 200, 400].map((users) => ({ name: `${users}-users`, users, props: { ...HUMAN, ...mix(users), rampup: 60, duration: 360 } })),
  // 20 shoppers all the time. After 3 minutes 380 more arrive within 60 s, stay 2 minutes and leave. Then 6 minutes to recover.
  spike: [{ name: '20-to-400-users', users: 400, props: { ...HUMAN, ...mix(20), ...crowd(380), rampup: 10, duration: 720, spike_delay: 180, spike_rampup: 60, spike_duration: 180 } }],
  soak: [{ name: '120-users', users: 120, props: { ...HUMAN, ...mix(120), rampup: 60, duration: 7260 } }],
  bottleneck: [
    ...[1, 5, 10, 25, 50].map((users) => ({ name: `full-list-${users}-users`, users, plan: LIMIT, props: { users, duration: 30, label: 'Full product list', query: '' } })),
    { name: 'one-product-50-users', users: 50, plan: LIMIT, props: { users: 50, duration: 30, label: 'One product only', query: 'banana' } },
    { name: 'reviews-50-users', users: 50, plan: LIMIT, props: { users: 50, duration: 30, label: 'Product reviews', path: '/rest/products/1/reviews' } },
  ],
};

// ---------- Find JMeter and the test password ----------
function findJMeter() {
  const isHome = (dir) => dir && fs.existsSync(path.join(dir, 'bin', 'ApacheJMeter.jar'));
  if (isHome(process.env.JMETER_HOME)) return process.env.JMETER_HOME;
  const places = ['C:\\', 'C:\\jmeter', 'C:\\Program Files', 'C:\\tools', os.homedir(), path.join(os.homedir(), 'Downloads'), path.join(os.homedir(), 'Desktop'), path.join(os.homedir(), 'Documents')];
  for (const place of places) {
    if (isHome(place)) return place;
    let names = [];
    try { names = fs.readdirSync(place).filter((n) => /jmeter/i.test(n)); } catch { /* folder is not there */ }
    for (const name of names) for (const dir of [path.join(place, name), path.join(place, name, name)]) if (isHome(dir)) return dir;
  }
  return stop('I cannot find JMeter. Tell me where it is first, for example in PowerShell:\n  $env:JMETER_HOME = "C:\\jmeter\\apache-jmeter-5.6.3"');
}

function findPassword(home) {
  if (process.env.URG_PASSWORD) return process.env.URG_PASSWORD;
  const file = path.join(home, 'bin', 'user.properties');
  const line = fs.existsSync(file) && fs.readFileSync(file, 'utf8').match(/^\s*urg_password\s*=\s*(\S+)\s*$/m);
  return line ? line[1] : stop(`No test password found. Add this line to ${file}:\n  urg_password=YourMadeUpPassword1`);
}

// ---------- Talk to the shop ----------
async function call(method, url, { token, body } = {}) {
  const response = await fetch(SHOP + url, {
    method,
    headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
    body: body && JSON.stringify(body),
  });
  const text = await response.text();
  try { return { status: response.status, json: JSON.parse(text) }; } catch { return { status: response.status }; }
}
const login = async (email, password) => (await call('POST', '/rest/user/login', { body: { email, password } })).json?.authentication;

// Orders use up stock. An empty shelf would look like a performance problem, so check first.
async function checkStock() {
  const ids = fs.readFileSync(path.join(here, 'products.csv'), 'utf8').split(/\r?\n/).slice(1).filter(Boolean).map(Number);
  const stock = (await call('GET', '/api/Quantitys/')).json.data;
  const low = ids.map((id) => ({ id, left: stock.find((s) => s.ProductId === id)?.quantity ?? 0 })).filter((s) => s.left < 20);
  if (low.length) stop(`Not enough stock: ${low.map((s) => `product ${s.id} has ${s.left} left`).join(', ')}.\nRestart Juice Shop to refill the shelves, then run this again.`);
}

// Every test must start the same way: all accounts exist and all baskets are empty.
async function prepareAccounts(home, password) {
  const emails = fs.readFileSync(path.join(here, 'users.csv'), 'utf8').split(/\r?\n/).slice(1).filter(Boolean);
  if (!(await login(emails.at(-1), password))) {
    console.log('Creating the test accounts...');
    fs.mkdirSync(path.join(here, 'results'), { recursive: true });
    const log = path.join(here, 'results', 'setup.jtl');
    fs.rmSync(log, { force: true });
    await jmeter(home, ['-t', 'setup-accounts.jmx', '-l', log], { urg_password: password });
    fs.rmSync(log, { force: true });
  }
  for (const email of emails) {
    const account = await login(email, password);
    if (!account) stop(`${email} cannot log in. Restart Juice Shop to wipe the old accounts, then run this again.`);
    const basket = await call('GET', `/rest/basket/${account.bid}`, { token: account.token });
    for (const product of basket.json?.data?.Products ?? []) await call('DELETE', `/api/BasketItems/${product.BasketItem.id}`, { token: account.token });
  }
  console.log(`${emails.length} accounts are ready and their baskets are empty.`);
}

// Every 5 seconds: how much memory and processor time is the shop using?
function watchShop(file) {
  fs.writeFileSync(file, 'time,memoryMB,cpuPercentOfOneCore\n');
  let last;
  const look = async () => {
    try {
      const text = await (await fetch(`${SHOP}/metrics`)).text();
      const value = (name) => Number(text.match(new RegExp(`^${name}(?:\\{[^}]*\\})? (\\S+)`, 'm'))?.[1]);
      const now = { time: Date.now(), cpu: value('process_cpu_seconds_total'), memory: value('process_resident_memory_bytes') / 1048576 };
      if (last) fs.appendFileSync(file, `${now.time},${now.memory.toFixed(1)},${((now.cpu - last.cpu) / ((now.time - last.time) / 1000) * 100).toFixed(1)}\n`);
      last = now;
    } catch { /* the shop was too busy to answer this time */ }
  };
  look();
  const timer = setInterval(look, 5000);
  return () => clearInterval(timer);
}

function jmeter(home, args, props) {
  const settings = Object.entries(props).map(([k, v]) => `-J${k}=${v}`);
  return new Promise((done) => {
    const child = spawn('java', ['-Xmx1g', '-jar', path.join(home, 'bin', 'ApacheJMeter.jar'), '-n', ...args, '-j', path.join(here, 'jmeter.log'), ...settings], { cwd: here, stdio: 'inherit' });
    child.on('error', () => stop('I cannot start Java. Check that "java -version" works.'));
    child.on('exit', (code) => (code ? stop(`JMeter failed. Look at the end of ${path.join(here, 'jmeter.log')}`) : done()));
  });
}

// ---------- Run ----------
const test = process.argv[2];
if (!TESTS[test]) stop(`Choose a test: ${Object.keys(TESTS).map((t) => `node run.mjs ${t}`).join(' | ')}`);

// An old copy of the script would run without logins and checkouts, so check before starting.
const script = fs.readFileSync(path.join(here, PLAN), 'utf8');
const missing = ['browse_users', 'search_users', 'basket_users', 'checkout_users', 'spike_browse_users', 'duration', 'sessions_per_minute'].filter((setting) => !script.includes(`__P(${setting},`));
if (missing.length) stop(`${PLAN} is not the full script. It is missing: ${missing.join(', ')}.\nReplace it with the full version, and close JMeter so it cannot save an old copy over it.`);

const home = findJMeter();
const password = findPassword(home);
const version = await call('GET', '/rest/admin/application-version').catch(() => stop(`Juice Shop is not running at ${SHOP}.`));

await checkStock();

const folder = path.join(here, 'results', test);
if (fs.existsSync(folder)) { // keep the old results, but never mix two runs
  const old = path.join(here, 'results', '_old');
  fs.mkdirSync(old, { recursive: true });
  fs.renameSync(folder, path.join(old, `${test}-${Date.now()}`));
}
fs.mkdirSync(folder, { recursive: true });

const minutes = Math.ceil(TESTS[test].reduce((sum, stage) => sum + stage.props.duration + 20, 0) / 60);
console.log(`\n${test.toUpperCase()} test on Juice Shop ${version.json?.version}. This takes about ${minutes} minutes.\n`);

for (const stage of TESTS[test]) {
  const out = path.join(folder, stage.name);
  fs.mkdirSync(out);
  if (!stage.plan) await prepareAccounts(home, password);
  console.log(`\n--- ${stage.name} ---`);
  const started = Date.now();
  const stopWatching = watchShop(path.join(out, 'shop-health.csv'));
  await jmeter(home, ['-t', stage.plan ?? PLAN, '-l', path.join(out, 'results.jtl'), '-e', '-o', path.join(out, 'html-report')], { ...stage.props, urg_password: password });
  stopWatching();
  const ran = (Date.now() - started) / 1000;
  if (ran < stage.props.duration * 0.9) stop(`${stage.name} ran for only ${Math.round(ran)} of ${stage.props.duration} seconds, so these results do not count.`);
  await wait(5000);
}

const info = {
  test, shopVersion: version.json?.version, finished: new Date().toISOString(),
  computer: `${os.cpus()[0]?.model.trim()}, ${os.cpus().length} logical processors, ${Math.round(os.totalmem() / 1073741824)} GB memory, ${os.platform()}`,
  stages: TESTS[test],
};
fs.writeFileSync(path.join(folder, 'run-info.json'), JSON.stringify(info, null, 2));
const { text, errors } = summarise(folder);
console.log(`\n${text}\nSaved in results/${test}. Open the html-report folder inside it to see the graphs.`);
if (test === 'smoke' && errors) process.exitCode = 1; // makes CI go red
