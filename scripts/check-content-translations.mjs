import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const english = JSON.parse(
  fs.readFileSync(path.join(root, 'public/locales/en/content.json'), 'utf8')
);
let missing = 0;

for (const lang of ['fil', 'ceb']) {
  const translations = JSON.parse(
    fs.readFileSync(
      path.join(root, `public/locales/${lang}/content.json`),
      'utf8'
    )
  );
  for (const key of Object.keys(english)) {
    if (!translations[key]) {
      console.log(`${lang}: missing translation for “${key}”`);
      missing += 1;
    }
  }
}

if (missing) process.exitCode = 1;
else console.log('All extracted content phrases have translations.');
