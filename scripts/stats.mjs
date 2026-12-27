// npm run stats [-- days] — visits and requests of alexkey.tech. Needs `npx netlify-cli login` once.
import { execFileSync } from 'node:child_process';
import { STORE, summarize } from '../netlify/lib/stats.mjs';

const days = Math.min(Math.max(Math.trunc(Number(process.argv[2])) || 30, 1), 90);
const from = new Date(Date.now() - (days - 1) * 86_400_000).toISOString().slice(0, 10);
const out = execFileSync('npx', ['-y', 'netlify-cli', 'blobs:list', STORE, '--json'], {
  env: { ...process.env, NETLIFY_SITE_ID: '134afcc4-9cd9-49da-9e53-cd5ec2205b34' },
  encoding: 'utf8',
  maxBuffer: 64 * 1024 * 1024,
});
const keys = JSON.parse(out).blobs.map((b) => b.key).filter((k) => k.slice(0, 10) >= from);
console.log(`Since ${from}`);
console.log(JSON.stringify(summarize(keys), null, 2));
