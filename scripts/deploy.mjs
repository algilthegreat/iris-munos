// npm run deploy
// Builds the static site for GitHub Pages and publishes out/ to the gh-pages branch of the
// GitHub repository (origin). GitHub serves that branch at https://algilthegreat.github.io/iris-munos/.
// Indexing follows VITE_INDEXING in .env.production (npm run go-live / preview-mode).
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const OUT = path.join(ROOT, 'out');

// Own domain later: SITE_URL=https://<domain>, NEXT_PUBLIC_BASE_PATH='' and public/CNAME.
const env = {
  ...process.env,
  SITE_URL: process.env.SITE_URL || 'https://algilthegreat.github.io/iris-munos',
  NEXT_PUBLIC_BASE_PATH: process.env.NEXT_PUBLIC_BASE_PATH ?? '/iris-munos',
  NEXT_TELEMETRY_DISABLED: '1',
};

const run = (cmd, args, cwd = ROOT) => {
  // npm is a .cmd on Windows (needs a shell); git is called directly so arguments stay intact.
  const r = spawnSync(cmd, args, { cwd, env, stdio: 'inherit', shell: cmd === 'npm' && process.platform === 'win32' });
  if (r.status !== 0) process.exit(r.status || 1);
};
const out = (cmd, args) => spawnSync(cmd, args, { cwd: ROOT, encoding: 'utf8' }).stdout.trim();

const remote = out('git', ['remote', 'get-url', 'origin']);
if (!remote) {
  console.error('No git remote "origin".');
  process.exit(1);
}

run('npm', ['run', 'build']);

// Publish out/ as the only commit of gh-pages (the branch holds the built site, not the sources).
fs.rmSync(path.join(OUT, '.git'), { recursive: true, force: true });
run('git', ['init', '-q', '-b', 'gh-pages'], OUT);
run('git', ['config', 'core.autocrlf', 'false'], OUT);
run('git', ['add', '-A'], OUT);
run('git', ['-c', 'user.name=deploy', '-c', 'user.email=deploy@users.noreply.github.com', 'commit', '-q', '-m', `Deploy ${new Date().toISOString()}`], OUT);
run('git', ['push', '-q', '-f', remote, 'gh-pages'], OUT);
fs.rmSync(path.join(OUT, '.git'), { recursive: true, force: true });

console.log(`\nPublished. Online in about a minute: ${env.SITE_URL}/`);
