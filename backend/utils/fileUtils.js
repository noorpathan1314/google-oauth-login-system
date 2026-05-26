import { readFile, writeFile } from 'fs/promises';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const dataDir = join(__dirname, '../data');

export async function readJSON(filename) {
  const data = await readFile(join(dataDir, filename), 'utf-8');
  return JSON.parse(data);
}

export async function writeJSON(filename, data) {
  await writeFile(join(dataDir, filename), JSON.stringify(data, null, 2));
}