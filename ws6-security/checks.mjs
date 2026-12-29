// Proves the security findings on your own local shop and saves the evidence.  Run:  node checks.mjs
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SHOP = 'http://localhost:3000'; // your own local shop only
const here = path.dirname(fileURLToPath(import.meta.url));
const stop = (message) => { console.error(`\nSTOPPED: ${message}\n`); process.exit(1); };
const hide = (secret) => `${secret.slice(0, 6)}...(hidden)`; // never save a whole token or hash

async function call(method, url, { token, body } = {}) {
  const response = await fetch(SHOP + url, {
    method,
    headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
    body: body && JSON.stringify(body),
  }).catch(() => stop(`Juice Shop is not running at ${SHOP}.`));
  const text = await response.text();
  let json; try { json = JSON.parse(text); } catch { /* not JSON */ }
  return { status: response.status, headers: response.headers, json };
}

// Makes a new test customer with a random password and one item in the basket.
async function customer(name) {
  const email = `${name}-${Date.now()}@example.com`, password = crypto.randomBytes(8).toString('hex');
  await call('POST', '/api/Users/', { body: { email, password, passwordRepeat: password } });
  const login = (await call('POST', '/rest/user/login', { body: { email, password } })).json?.authentication;
  if (!login) stop('A new test customer could not log in. Restart Juice Shop and try again.');
  await call('POST', '/api/BasketItems/', { token: login.token, body: { ProductId: 1, BasketId: String(login.bid), quantity: 1 } });
  return { email, password, token: login.token, basket: login.bid };
}

const rows = [];
const record = (id, title, request, expected, actual, finding) => {
  rows.push({ id, title, request, expected, actual, finding });
  console.log(`${finding.padEnd(14)} ${id}  ${title}\n${' '.repeat(15)}${actual}\n`);
};

const version = (await call('GET', '/rest/admin/application-version')).json?.version;
console.log(`\nChecking Juice Shop ${version}\n`);
const sipho = await customer('sipho'), lesedi = await customer('lesedi');

// ---------- Vulnerabilities ----------
const other = await call('GET', `/rest/basket/${sipho.basket}`, { token: lesedi.token });
const seen = other.json?.data?.Products?.map((p) => p.name).join(', ');
record('SEC-01', "One customer can open another customer's basket", `GET /rest/basket/${sipho.basket} with lesedi's token (this is sipho's basket)`,
  '403 Forbidden', `${other.status}${seen ? `, and lesedi sees sipho's items: ${seen}` : ''}`, other.status === 200 && seen ? 'CONFIRMED' : 'NOT CONFIRMED');

const inside = JSON.parse(Buffer.from(sipho.token.split('.')[1], 'base64url').toString()).data ?? {};
const plainMd5 = crypto.createHash('md5').update(sipho.password).digest('hex') === inside.password;
record('SEC-02', 'The login token contains the password hash', "Read the middle part of sipho's own login token", 'No password data in the token',
  inside.password ? `Password hash found: ${hide(inside.password)}${plainMd5 ? '. It is plain MD5 with no salt' : ''}` : 'No password hash found', inside.password ? 'CONFIRMED' : 'NOT CONFIRMED');

const logout = await call('GET', '/rest/saveLoginIp', { token: sipho.token });
const after = await call('GET', '/api/Addresss', { token: sipho.token });
const fake = await call('GET', '/api/Addresss', { token: 'not-a-token' });
record('SEC-03', 'The login token still works after logging out', "Log sipho out, then GET /api/Addresss with her old token", '401 Unauthorized',
  `${after.status} with the old token (a fake token gets ${fake.status}, logout call returned ${logout.status})`, after.status === 200 && fake.status === 401 ? 'CONFIRMED' : 'NOT CONFIRMED');

const text = `Security test ${Date.now()}`;
const review = await call('PUT', '/rest/products/6/reviews', { body: { message: text, author: 'not-me@example.com' } });
const shown = (await call('GET', '/rest/products/6/reviews')).json?.data?.find((r) => r.message === text);
record('SEC-04', 'Anyone can post a review under any name, without logging in', 'PUT /rest/products/6/reviews with no token', '401 Unauthorized',
  `${review.status}${shown ? `, and the review is shown as written by ${shown.author}` : ''}`, shown ? 'CONFIRMED' : 'NOT CONFIRMED');

const folder = await fetch(`${SHOP}/ftp`);
const names = [...(await folder.text()).matchAll(/title="([^"]+\.[a-z]+)"/g)].map((m) => m[1]);
record('SEC-06', 'A folder with internal files is open to everyone', 'GET /ftp with no token (file names only, no files opened)', '401, 403 or 404',
  `${folder.status}${names.length ? `, listing ${names.length} files, such as ${names.slice(0, 3).join(', ')}` : ''}`, folder.status === 200 && names.length ? 'CONFIRMED' : 'NOT CONFIRMED');

// ---------- ASVS 4.0.3, Level 1 ----------
const short = crypto.randomBytes(3).toString('hex').slice(0, 5);
const weak = await call('POST', '/api/Users/', { body: { email: `short-${Date.now()}@example.com`, password: short, passwordRepeat: short } });
record('ASVS 2.1.1', 'Passwords must have at least 12 characters', 'Register with a 5-character password', 'Refused', `${weak.status}, ${weak.status === 201 ? 'account created' : 'refused'}`, weak.status === 201 ? 'FAIL' : 'PASS');
record('ASVS 3.3.1', 'Logging out must end the session', 'Same check as SEC-03', '401 Unauthorized', String(after.status), after.status === 200 ? 'FAIL' : 'PASS');
record('ASVS 4.2.1', "Customers must not reach each other's records", 'Same check as SEC-01', '403 Forbidden', String(other.status), other.status === 200 ? 'FAIL' : 'PASS');
const urls = ['/', '/rest/products/search?q=', '/api/Quantitys/', '/rest/admin/application-version', '/api/Addresss', '/main.js', '/socket.io/?EIO=4&transport=polling'];
const missing = [];
for (const url of urls) if ((await call('GET', url)).headers.get('x-content-type-options') !== 'nosniff') missing.push(url);
record('ASVS 14.4.4', 'Responses must send X-Content-Type-Options: nosniff', `GET ${urls.join(', ')}`, 'Header on every response', missing.length ? `Missing on ${missing.join(', ')}` : `Present on all ${urls.length} sampled responses`, missing.length ? 'FAIL' : 'PASS');
record('ASVS 9.1.1', 'All connections must use HTTPS', 'Look at the address of the test shop', 'HTTPS', 'The local test copy uses http://localhost. Only the real URG server can be checked', 'NOT APPLICABLE');

fs.mkdirSync(path.join(here, 'evidence'), { recursive: true });
const cell = (value) => String(value).replaceAll('|', '\\|');
fs.writeFileSync(path.join(here, 'evidence', 'checks.md'), `# Security check evidence

Run: ${new Date().toISOString()}
Shop: Juice Shop ${version}, local copy

sipho and lesedi are test customers made for this run. Tokens and hashes are hidden.

| ID | Check | What was sent | Expected | Actual | Result |
|---|---|---|---|---|---|
${rows.map((r) => `| ${[r.id, r.title, r.request, r.expected, r.actual, `**${r.finding}**`].map(cell).join(' | ')} |`).join('\n')}
`);
console.log('Saved in evidence/checks.md');
