import { cp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { extname } from 'node:path';

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
};
const assets = {};
for (const entry of await readdir('dist/client', { recursive: true, withFileTypes: true })) {
  if (!entry.isFile() || !types[extname(entry.name)]) continue;
  const path = entry.parentPath + '/' + entry.name;
  const data = await readFile(path);
  assets[path.slice('dist/client'.length)] = { type: types[extname(entry.name)], data: data.toString('base64') };
}
await rm('dist/server', { recursive: true, force: true });
await mkdir('dist/server', { recursive: true });
const worker = await readFile('worker/index.js', 'utf8');
await writeFile('dist/server/index.js', 'const assets = ' + JSON.stringify(assets) + ';\n' + worker);
await rm('dist/client', { recursive: true });
await mkdir('dist/.openai', { recursive: true });
await cp('.openai/hosting.json', 'dist/.openai/hosting.json');
