import { readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const match = html.match(/<script>([\\s\\S]*?)<\\/script>/i);
if (!match) {
  console.error('No se encontró el bloque JavaScript principal.');
  process.exit(1);
}
const temp = join(tmpdir(), 'lunaria-inline-check.js');
await writeFile(temp, match[1], 'utf8');
const result = spawnSync(process.execPath, ['--check', temp], { stdio: 'inherit' });
process.exit(result.status ?? 1);
