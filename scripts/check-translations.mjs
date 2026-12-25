import { spawnSync } from 'node:child_process';

const checks = [
  'scripts/check-interface-translations.mjs',
  'scripts/check-content-translations.mjs',
  'scripts/check-markdown-translations.mjs',
];

let failed = false;
for (const script of checks) {
  const result = spawnSync(process.execPath, [script], { stdio: 'inherit' });
  if (result.status !== 0) failed = true;
}

if (failed) process.exitCode = 1;
