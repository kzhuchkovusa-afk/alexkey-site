#!/usr/bin/env node
/**
 * Uploads the trial lessons to the private Netlify Blobs store (docs/trial-lessons.md).
 *   node scripts/upload-lessons.mjs <folder with manifest.json> [--check]
 * Needs a signed-in Netlify CLI. manifest.json goes last, so the site never points to a file that is not there yet.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

const SITE_ID = '134afcc4-9cd9-49da-9e53-cd5ec2205b34'; // alexkey-site
const [dir, flag] = process.argv.slice(2);
if (!dir) throw new Error('Usage: node scripts/upload-lessons.mjs <folder> [--check]');

const manifest = JSON.parse(readFileSync(path.join(dir, 'manifest.json'), 'utf8'));
const { trialLessons } = await import('../src/copy/trial-lessons.ts');
const onPage = new Set(trialLessons.lessons.flatMap((l) => l.files.map((f) => f.key)));
const problems = [
  ...[...onPage].filter((k) => !manifest[k]).map((k) => `on the page, not in the manifest: ${k}`),
  ...Object.keys(manifest).filter((k) => !onPage.has(k)).map((k) => `in the manifest, not on the page: ${k}`),
  ...Object.values(manifest).filter((i) => i.blob && !existsSync(path.join(dir, i.blob))).map((i) => `no file: ${i.blob}`),
];
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
const names = [...Object.values(manifest).flatMap((i) => i.blob ?? []), 'manifest.json'];
if (flag !== '--check') {
  for (const name of names) {
    execFileSync('npx', ['-y', 'netlify-cli', 'blobs:set', 'trial-lessons', name, '--input', path.resolve(dir, name)], {
      stdio: ['ignore', 'ignore', 'inherit'],
      env: { ...process.env, NETLIFY_SITE_ID: SITE_ID },
    });
    console.log('uploaded', name);
  }
}
console.log(`${names.length} files, ${onPage.size} buttons: OK`);
