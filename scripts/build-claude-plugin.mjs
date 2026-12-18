import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildClaudeTree } from './lib/claude-tree.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = process.argv[2] ?? path.join(ROOT, 'dist', 'claude-plugin');

const written = await buildClaudeTree(ROOT, outDir);
console.log(`Claude directory tree written to ${outDir}: ${written.join(', ')}`);
