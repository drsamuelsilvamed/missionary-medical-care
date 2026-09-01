import { cp, mkdir, readdir, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const buildDir = join(process.cwd(), 'dist');
const clientDir = join(buildDir, 'client');
const publicDir = join(buildDir, 'public');
const serverDir = join(buildDir, 'server');
const workerPath = join(serverDir, 'index.js');

const worker = `export default {
  async fetch(request, env) {
    const asset = await env.ASSETS.fetch(request);
    // The asset service redirects an unknown extensionless path to the home path with 307.
    // Treat that response like a miss so React Router can render deep links.
    if ((asset.status >= 200 && asset.status < 300) || request.method !== 'GET') return asset;

    const url = new URL(request.url);
    if (url.pathname.includes('.')) return asset;

    return env.ASSETS.fetch(new Request(new URL('/index.html', url), request));
  },
};
`;

await rm(clientDir, { recursive: true, force: true });
await rm(publicDir, { recursive: true, force: true });
await mkdir(clientDir, { recursive: true });
await mkdir(publicDir, { recursive: true });

for (const entry of await readdir(buildDir)) {
  if (entry === '.openai' || entry === 'client' || entry === 'public' || entry === 'server') continue;
  await cp(join(buildDir, entry), join(publicDir, entry), { recursive: true });
  await cp(join(buildDir, entry), join(clientDir, entry), { recursive: true });
}

await mkdir(serverDir, { recursive: true });
await writeFile(workerPath, worker, 'utf8');
console.log('Sites worker and static assets created:', workerPath);
