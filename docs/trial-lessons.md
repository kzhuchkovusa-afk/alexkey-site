# Trial lessons (`/trial-lessons`)

A visitor sends the form → the request is saved → five trial lessons open at once on `/trial-lessons/ready` for 30 days
in that browser. No email is sent: that needs an email service and a postal address (CAN-SPAM).

This repository is public, so **the lesson files and their links are never committed**. They live in Netlify Blobs:

| Store | What is inside |
| --- | --- |
| `trial-lessons` | `manifest.json` (key → file or link) and the files |
| `trial-lessons-leads` | requests, one entry each; a copy goes to Netlify Forms → `trial-lessons` |
| `trial-lessons-access` | hashes of the access tokens with an end date |

Stores are shared by production and deploy previews: a test on a preview leaves a real entry.

## Change the lessons

1. Edit the folder with the files and its `manifest.json` (kept outside the repository).
2. Upload: `npx netlify-cli login`, then `node scripts/upload-lessons.mjs <folder>`.
3. A new or removed key also changes `src/copy/trial-lessons.ts`; the script stops if the two differ.

Tests: `node --test netlify/lib/lessons.test.mjs`
