// Downloads the app APK so a clean clone (and CI) does not need it committed.
// Verify the URL on the release page if the version ever changes.
import { createWriteStream, existsSync, mkdirSync } from 'node:fs';
import { pipeline } from 'node:stream/promises';

const VERSION = '2.3.0';
const FILE = `mda-${VERSION}-27.apk`;
const URL = `https://github.com/saucelabs/my-demo-app-android/releases/download/${VERSION}/${FILE}`;
const OUT = `app/${FILE}`;

mkdirSync('app', { recursive: true });
if (existsSync(OUT)) { console.log(`Already here: ${OUT}`); process.exit(0); }

console.log(`Downloading ${URL}`);
const res = await fetch(URL, { redirect: 'follow' });
if (!res.ok) { console.error(`Download failed: ${res.status}. Check the URL on the releases page.`); process.exit(1); }
await pipeline(res.body, createWriteStream(OUT));
console.log(`Saved ${OUT}`);
