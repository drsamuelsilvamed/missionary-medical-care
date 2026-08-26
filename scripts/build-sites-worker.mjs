import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const serverDir = join(process.cwd(), 'dist', 'server');
const workerPath = join(serverDir, 'index.js');

const worker = `export default {
  async fetch(request, env) {
    const asset = await env.ASSETS.fetch(request);
    if (asset.status !== 404 || request.method !== 'GET') return asset;

    const url = new URL(request.url);
    if (url.pathname.includes('.')) return asset;

    return env.ASSETS.fetch(new Request(new URL('/index.html', url), request));
  },
};
`;

await mkdir(serverDir, { recursive: true });
await writeFile(workerPath, worker, 'utf8');
console.log('Sites worker created:', workerPath);
