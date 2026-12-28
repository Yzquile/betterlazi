# Translation workflow

BetterLazi uses English as the source language and falls back to English whenever a Filipino or Cebuano translation is not available. Translate the most important citizen-facing pages first; a page does not need to wait for every other page to be translated.

## Where translations live

| Purpose                                   | File or folder                           |
| ----------------------------------------- | ---------------------------------------- |
| Supported languages and language selector | `src/i18n/languages.ts`                  |
| Runtime interface strings                 | `public/locales/<language>/common.json`  |
| Category and page-list labels             | `public/locales/<language>/content.json` |
| Localized Markdown pages                  | Beside the English page in `content/`    |
| Required priority pages                   | `scripts/translation-priority.json`      |

`src/i18n/locales/` is retained for the starter-kit setup script, but it is not the runtime source for the current BetterLazi application. The browser loads locale files from `public/locales/` through `src/i18n.ts`.

## Translate an existing Markdown page

Given this English page:

```text
content/services/business/tax-registration.md
```

Create localized files with the same slug:

```text
content/services/business/tax-registration.fil.md
content/services/business/tax-registration.ceb.md
```

Keep the following unchanged:

- the filename slug and folder location;
- placeholders such as `{POLICE_PHONE}` and `{RHU_PHONE}`;
- URLs, route links, source citations, and phone/email values;
- the factual meaning, requirements, warnings, and verification status.

Translate the title, headings, paragraphs, lists, tables, and link text. Keep Markdown valid and preserve the page’s information hierarchy.

## Translate interface and category text

For buttons, navigation, headings, and other interface text, add the same key to:

```text
public/locales/en/common.json
public/locales/fil/common.json
public/locales/ceb/common.json
```

For category names, category descriptions, and page-list labels, use the matching `content.json` file in each language. The English file is the key source; Filipino and Cebuano values must not be empty.

## Add a new language

1. Add the language code to `LanguageType` in `src/types/index.ts`.
2. Add its display information to `src/i18n/languages.ts`.
3. Create `public/locales/<code>/common.json` and `public/locales/<code>/content.json`.
4. Add the language code to the language lists in the translation check and extraction scripts.
5. Add localized Markdown sidecars for every page listed in `scripts/translation-priority.json`.
6. Run the checks and build before submitting the change.

The language selector and i18next supported-language list are generated from `src/i18n/languages.ts`. A missing localized Markdown page uses the English page automatically.

## Priority workflow

The required Markdown pages are listed in `scripts/translation-priority.json`. These currently cover emergency contacts, police help, health inquiries, PSA birth certificates, and business permits. Each priority page must have both `.fil.md` and `.ceb.md` versions.

Run either package-manager form:

```sh
pnpm i18n:check
# or
npm run i18n:check
```

This checks interface keys, extracted category labels, and required Markdown files. It reports non-priority pages that still use English fallback without blocking the contribution.

Then build the site:

```sh
pnpm build
# or
npm run build
```

## Review checklist

- Ask a fluent Filipino or Cebuano reviewer to check the translation, especially legal, medical, emergency, and government terms.
- Confirm names, phone numbers, fees, dates, URLs, and source notes were not changed accidentally.
- Do not invent a local requirement or translate an unverified fact as if it were confirmed.
- Test the language selector on a priority page and confirm that missing non-priority pages fall back to English.
- Do not commit generated `public/search-index.json`, `dist/`, or environment files.
