import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const source = path.join(root, 'src/data/services.yaml');
const locales = ['en', 'fil', 'ceb'];
const files = locales.map(lang => path.join(root, `public/locales/${lang}/content.json`));
const text = fs.readFileSync(source, 'utf8');
const phrases = [...text.matchAll(/(?:category|description):\s*['"]([^'"]+)['"]/g)].map(match => match[1]);

for (const [index, file] of files.entries()) {
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  for (const phrase of phrases) {
    if (!(phrase in data)) data[phrase] = index === 0 ? phrase : '';
  }
  fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`);
}

console.log(`Found ${phrases.length} service phrases and updated ${files.length} locale files.`);
