// Runs a whole test suite from a clean clone with one command.
//   node run-tests.mjs ui     Playwright UI tests and Gherkin scenarios, on three browsers
//   node run-tests.mjs api    Postman collection, then the code-based API tests
// Needs Node.js 22 or later, and Docker (unless Juice Shop is already running).
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const IMAGE = 'bkimminich/juice-shop:v20.5.0'; // the version the cohort pinned
const CONTAINER = 'urg-shop-tests';
const SHOP = 'http://localhost:3000';
const root = path.dirname(fileURLToPath(import.meta.url));

const SUITES = {
  ui: { folder: 'ws2-ui-automation', prepare: ['npx playwright install'], tests: ['npm test'] },
  // Postman runs first. The code tests run even if Postman finds defects.
  api: { folder: 'ws3-api-tests', prepare: [], tests: ['npm run test:postman', 'npm run test:code'] },
};

const suite = SUITES[process.argv[2]];
if (!suite) {
  console.error('Choose a suite: node run-tests.mjs ui | node run-tests.mjs api');
  process.exit(1);
}

const cwd = path.join(root, suite.folder);
const run = (command) => {
  console.log(`\n> ${command}`);
  return spawnSync(command, { cwd, shell: true, stdio: 'inherit' }).status ?? 1;
};
const shopAnswers = () => fetch(`${SHOP}/rest/admin/application-version`).then((r) => r.ok, () => false);

let startedShop = false;
const finish = (code) => {
  if (startedShop) run(`docker rm -f ${CONTAINER}`);
  process.exit(code);
};

if (await shopAnswers()) {
  console.log(`Using the Juice Shop that is already running at ${SHOP}.`);
} else {
  if (run(`docker run -d --rm --name ${CONTAINER} -p 3000:3000 ${IMAGE}`)) {
    console.error('\nJuice Shop could not start. Open Docker Desktop, then try again.');
    process.exit(1);
  }
  startedShop = true;
  const giveUp = Date.now() + 120_000;
  while (!(await shopAnswers())) {
    if (Date.now() > giveUp) {
      console.error('\nJuice Shop did not answer within 2 minutes.');
      finish(1);
    }
    await new Promise((done) => setTimeout(done, 2000));
  }
}

for (const command of ['npm ci', ...suite.prepare]) if (run(command)) finish(1);

const failed = suite.tests.map(run).some((status) => status !== 0);
console.log(failed ? '\nSome tests failed. Compare them with the known defects.' : '\nAll tests passed.');
finish(failed ? 1 : 0);
