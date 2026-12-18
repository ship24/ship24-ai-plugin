import { cp, mkdir, readdir, readFile, rm, stat } from 'node:fs/promises';
import path from 'node:path';

// Only what Claude Code loads, plus the listing README and license: the directory reviews nothing else.
export const CLAUDE_TREE = [
  ['.claude-plugin/plugin.json', '.claude-plugin/plugin.json'],
  ['.mcp.json', '.mcp.json'],
  ['skills', 'skills'],
  ['agents', 'agents'],
  ['LICENSE', 'LICENSE'],
  ['docs/claude-directory.md', 'README.md'],
];

async function exists(target) {
  try {
    await stat(target);
    return true;
  } catch {
    return false;
  }
}

async function assertSafeToClear(root, outDir) {
  const relative = path.relative(outDir, root);
  const outsideRoot = path.isAbsolute(relative) || relative.split(path.sep)[0] === '..';
  if (!outsideRoot) {
    throw new Error(`Refusing to clear ${outDir}: it is the repository root or contains it.`);
  }
  const names = (await readdir(outDir)).filter((name) => name !== '.git');
  if (names.length > 0 && !(await exists(path.join(outDir, '.claude-plugin', 'plugin.json')))) {
    throw new Error(
      `Refusing to clear ${outDir}: it is not empty and holds no earlier Claude tree.`,
    );
  }
}

export async function buildClaudeTree(root, outDir) {
  const sourceRoot = path.resolve(root);
  const target = path.resolve(outDir);
  const manifest = JSON.parse(
    await readFile(path.join(sourceRoot, '.claude-plugin', 'plugin.json'), 'utf8'),
  );
  const entries = [...CLAUDE_TREE];
  if (manifest.icon) {
    const icon = path.normalize(manifest.icon);
    if (path.isAbsolute(icon) || icon.startsWith('..')) {
      throw new Error(`plugin.json icon "${manifest.icon}" must be a path inside the plugin.`);
    }
    entries.push([icon, icon]);
  }
  const missing = [];
  for (const [from] of entries) {
    if (!(await exists(path.join(sourceRoot, from)))) missing.push(from);
  }
  if (missing.length > 0) throw new Error(`Missing from the plugin: ${missing.join(', ')}`);

  await mkdir(target, { recursive: true });
  await assertSafeToClear(sourceRoot, target);
  for (const name of await readdir(target)) {
    // A git worktree keeps its link in .git; everything else is rebuilt so deletions carry over.
    if (name !== '.git') await rm(path.join(target, name), { recursive: true, force: true });
  }
  for (const [from, to] of entries) {
    await cp(path.join(sourceRoot, from), path.join(target, to), { recursive: true });
  }
  return entries.map(([, to]) => to);
}
