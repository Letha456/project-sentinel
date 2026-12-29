// Runs OWASP ZAP in Docker against your own local shop.
//   node zap-scan.mjs baseline    looks around only, about 5 minutes
//   node zap-scan.mjs full        logs in and attacks the shop, up to about 40 minutes
import { spawn } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const scan = process.argv[2];
const stop = (message) => { console.error(`\nSTOPPED: ${message}\n`); process.exit(1); };
if (!['baseline', 'full'].includes(scan)) stop('Choose a scan: node zap-scan.mjs baseline | node zap-scan.mjs full');

const SHOP = 'http://localhost:3000';
const linux = process.platform === 'linux'; // GitHub's computers
const target = linux ? SHOP : 'http://host.docker.internal:3000'; // the same shop, seen from inside Docker
const folder = path.join(path.dirname(fileURLToPath(import.meta.url)), 'zap');
fs.mkdirSync(folder, { recursive: true });
if (linux) fs.chmodSync(folder, 0o777); // ZAP runs as a different user there

const post = async (url, body) => (await fetch(SHOP + url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })).json();
await fetch(`${SHOP}/rest/admin/application-version`).catch(() => stop(`Juice Shop is not running at ${SHOP}.`));

const environment = { ...process.env };
const args = ['run', '--rm', '-v', `${folder}:/zap/wrk:rw`, ...(linux ? ['--network', 'host'] : [])];
if (scan === 'full') {
  const email = `zap-${Date.now()}@example.com`, password = crypto.randomBytes(8).toString('hex');
  await post('/api/Users/', { email, password, passwordRepeat: password });
  const token = (await post('/rest/user/login', { email, password })).authentication?.token;
  if (!token) stop('The test customer could not log in. Restart Juice Shop and try again.');
  environment.ZAP_AUTH_HEADER_VALUE = `Bearer ${token}`; // ZAP adds this to its requests
  environment.ZAP_AUTH_HEADER_SITE = new URL(target).hostname; // but only to your shop, never to other sites
  args.push('-e', 'ZAP_AUTH_HEADER_VALUE', '-e', 'ZAP_AUTH_HEADER_SITE');
  console.log(`ZAP is logged in as ${email}.`);
}
args.push('ghcr.io/zaproxy/zaproxy:stable', `zap-${scan === 'full' ? 'full-scan' : 'baseline'}.py`, '-t', target, '-j', '-m', '3', '-I',
  '-r', `${scan}-report.html`, '-w', `${scan}-report.md`, '-J', `${scan}-report.json`);
if (scan === 'full') args.push('-z', '-config scanner.maxScanDurationInMins=30');

const child = spawn('docker', args, { stdio: 'inherit', env: environment });
child.on('error', () => stop('I cannot start Docker. Open Docker Desktop first.'));
child.on('exit', (code) => {
  const report = path.join(folder, `${scan}-report.md`);
  if (!fs.existsSync(report)) stop(`ZAP did not write a report (exit code ${code}). Read the lines above.`);
  console.log(`\nSaved in ws6-security/zap/${scan}-report.md`);
});
