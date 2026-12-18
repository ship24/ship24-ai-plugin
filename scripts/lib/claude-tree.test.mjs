import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { buildClaudeTree } from './claude-tree.mjs';

async function write(root, relative, content) {
  await mkdir(path.dirname(path.join(root, relative)), { recursive: true });
  await writeFile(path.join(root, relative), content);
}

async function fixture() {
  const root = await mkdtemp(path.join(os.tmpdir(), 'claude-tree-src-'));
  const manifest = JSON.stringify({ name: 'ship24', icon: './.claude-plugin/icon.png' });
  await write(root, '.claude-plugin/plugin.json', manifest);
  await write(root, '.claude-plugin/marketplace.json', '{}');
  await write(root, '.claude-plugin/icon.png', 'png');
  await write(root, '.mcp.json', '{}');
  await write(root, 'skills/ship24-a/SKILL.md', 'skill');
  await write(root, 'agents/reviewer.md', 'agent');
  await write(root, 'LICENSE', 'MIT');
  await write(root, 'docs/claude-directory.md', 'listing');
  await write(root, 'README.md', 'repo readme');
  await write(root, 'package.json', '{}');
  await write(root, 'pnpm-lock.yaml', 'lock');
  await write(root, 'scripts/tool.mjs', 'tool');
  await write(root, 'plugin.json', '{}');
  return root;
}

test('builds only the Claude plugin files, with the listing README', async () => {
  const root = await fixture();
  const out = await mkdtemp(path.join(os.tmpdir(), 'claude-tree-out-'));
  await buildClaudeTree(root, out);

  assert.deepEqual((await readdir(out)).sort(), [
    '.claude-plugin',
    '.mcp.json',
    'LICENSE',
    'README.md',
    'agents',
    'skills',
  ]);
  assert.deepEqual((await readdir(path.join(out, '.claude-plugin'))).sort(), [
    'icon.png',
    'plugin.json',
  ]);
  assert.equal(await readFile(path.join(out, 'README.md'), 'utf8'), 'listing');
  assert.equal(await readFile(path.join(out, 'skills/ship24-a/SKILL.md'), 'utf8'), 'skill');
});

test('a rebuild drops stale files and keeps the worktree .git link', async () => {
  const root = await fixture();
  const out = await mkdtemp(path.join(os.tmpdir(), 'claude-tree-out-'));
  await buildClaudeTree(root, out);
  await write(out, 'skills/removed/SKILL.md', 'stale');
  await write(out, '.git', 'gitdir: elsewhere');
  await buildClaudeTree(root, out);

  assert.deepEqual(await readdir(path.join(out, 'skills')), ['ship24-a']);
  assert.equal(await readFile(path.join(out, '.git'), 'utf8'), 'gitdir: elsewhere');
});

test('refuses to clear the repository root or an unrelated folder', async () => {
  const root = await fixture();
  await assert.rejects(buildClaudeTree(root, root), /repository root/);
  const unrelated = await mkdtemp(path.join(os.tmpdir(), 'claude-tree-other-'));
  await write(unrelated, 'notes.txt', 'keep me');
  await assert.rejects(buildClaudeTree(root, unrelated), /not empty/);
  assert.equal(await readFile(path.join(unrelated, 'notes.txt'), 'utf8'), 'keep me');
});

test('a missing icon fails before an earlier tree is touched', async () => {
  const root = await fixture();
  const out = await mkdtemp(path.join(os.tmpdir(), 'claude-tree-out-'));
  await buildClaudeTree(root, out);
  await rm(path.join(root, '.claude-plugin/icon.png'));
  await assert.rejects(buildClaudeTree(root, out), /Missing from the plugin: .*icon\.png/);
  assert.equal(await readFile(path.join(out, 'README.md'), 'utf8'), 'listing');
});

test('rejects an icon outside the plugin', async () => {
  const root = await fixture();
  await write(
    root,
    '.claude-plugin/plugin.json',
    JSON.stringify({ name: 'ship24', icon: '../x.png' }),
  );
  const out = await mkdtemp(path.join(os.tmpdir(), 'claude-tree-out-'));
  await assert.rejects(buildClaudeTree(root, out), /inside the plugin/);
});
