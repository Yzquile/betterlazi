import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const languages = ['fil', 'ceb'];
const sourcePath = path.join(root, 'public/locales/en/common.json');
const source = JSON.parse(fs.readFileSync(sourcePath, 'utf8'));

function flatten(value, prefix = '') {
  const entries = [];
  for (const [key, child] of Object.entries(value)) {
    const next = prefix ? `${prefix}.${key}` : key;
    if (child && typeof child === 'object' && !Array.isArray(child)) {
      entries.push(...flatten(child, next));
    } else {
      entries.push([next, child]);
    }
  }
  return entries;
}

const expected = flatten(source);
let missing = 0;

for (const language of languages) {
  const file = path.join(root, `public/locales/${language}/common.json`);
  const translation = JSON.parse(fs.readFileSync(file, 'utf8'));
  const values = new Map(flatten(translation));

  for (const [key] of expected) {
    const value = values.get(key);
    if (typeof value !== 'string' || !value.trim()) {
      console.log(`${language}: missing interface translation for ${key}`);
      missing += 1;
    }
  }
}

if (missing) {
  process.exitCode = 1;
} else {
  console.log(
    'All interface translations are present for Filipino and Cebuano.'
  );
}
