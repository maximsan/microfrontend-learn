// Creates practice/acme-shop/: a copy of the capstone's starter, as its own git
// repo, so your build keeps a history without being pushed with the book.
//   npm run practice:init
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const starter = join(root, 'capstone/starter');
const target = join(root, 'practice/acme-shop');

if (existsSync(target)) {
  console.error(`${relative(root, target)} already exists. Delete it first to start over.`);
  process.exit(1);
}

cpSync(starter, target, { recursive: true });
rmSync(join(target, 'README.md'));

// The copies sit at a different depth, so point their imports of the capstone's
// shared code (lib.mjs) back at capstone/. Imports inside the copy stay as they are.
const files = readdirSync(target, { recursive: true }).filter((f) => f.endsWith('.mjs'));
for (const file of files) {
  const copy = join(target, file);
  const original = join(starter, file);
  const source = readFileSync(copy, 'utf8').replace(/from '(\.[^']+)'/g, (line, spec) => {
    const imported = resolve(dirname(original), spec);
    if (imported.startsWith(starter)) return line;
    return `from '${relative(dirname(copy), imported)}'`;
  });
  writeFileSync(copy, source.replace('capstone/starter/README.md', 'practice/README.md'));
}

// Commit as whoever commits to the book: the name may be set only in its repo config.
const identity = ['user.name', 'user.email'].flatMap((key) => {
  const value = execFileSync('git', ['config', key], { cwd: root, encoding: 'utf8' }).trim();
  return ['-c', `${key}=${value}`];
});
const git = (...args) => execFileSync('git', [...identity, ...args], { cwd: target, stdio: 'inherit' });
git('init', '--quiet');
git('add', '.');
git('commit', '--quiet', '-m', 'chore: start from the capstone starter');
console.log(`Your Acme Shop is in ${relative(root, target)}, with its own git history. Next: npm run practice`);
