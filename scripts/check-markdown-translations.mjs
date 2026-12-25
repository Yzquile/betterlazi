import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const contentRoot = path.join(root, 'content');
const priority = JSON.parse(
  fs.readFileSync(path.join(root, 'scripts/translation-priority.json'), 'utf8')
);
let missing = 0;
let optionalMissing = 0;

function walk(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const file = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(file) : [file];
  });
}

const sourceFiles = walk(contentRoot).filter(
  file => file.endsWith('.md') && !/\.(fil|ceb)\.md$/.test(file)
);
const required = new Set(
  priority.markdown.map(file => path.resolve(root, file))
);

for (const file of sourceFiles) {
  for (const language of ['fil', 'ceb']) {
    const localized = file.replace(/\.md$/, `.${language}.md`);
    if (!fs.existsSync(localized)) {
      if (required.has(file)) {
        console.log(
          `${language}: missing required ${path.relative(root, localized)}`
        );
        missing += 1;
      } else {
        optionalMissing += 1;
      }
    }
  }
}

if (missing) {
  console.log(`\n${missing} required localized Markdown file(s) are missing.`);
  process.exitCode = 1;
} else {
  console.log(
    'All priority Markdown files have Filipino and Cebuano translations.'
  );
  if (optionalMissing) {
    console.log(
      `${optionalMissing} non-priority Markdown file(s) still use English fallback.`
    );
  }
}
