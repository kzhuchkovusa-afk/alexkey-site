// GET /api/lessons/file/<key> — a lesson file or its slides, after a request. Logic: netlify/lib/lessons.mjs.
import { getStore } from '@netlify/blobs';
import { handleFile } from '../lib/lessons.mjs';

export default (req, context) =>
  handleFile(req, context.params.key, { files: getStore('trial-lessons'), access: getStore('trial-lessons-access') });

export const config = { path: '/api/lessons/file/:key', method: 'GET' };
