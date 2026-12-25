# BetterLazi

BetterLazi is an independent, unofficial, community-maintained civic technology project for the Municipality of Lazi, Siquijor, Philippines. The site publishes practical information about local services, government offices, barangays, schools, facilities, and public records.

## Start here

Use a compatible Node.js runtime and your preferred package manager. The maintainer uses pnpm, but the standard npm scripts work with npm as well:

```sh
pnpm install --frozen-lockfile
pnpm dev
```

With npm, use `npm install` followed by `npm run dev`. Do not commit a generated `package-lock.json`; this repository keeps `pnpm-lock.yaml` as its canonical lockfile.

Useful checks before opening a pull request:

```sh
pnpm lint
pnpm build
```

`pnpm dev` and `pnpm build` create a local search index from the files in `content/`. The generated `public/search-index.json` is ignored and should not be committed.

## Where files belong

```text
content/
├── services/<category>/       Published service guides (.md) and their index.yaml
└── government/<category>/     Published government pages (.md) and their index.yaml

src/
├── pages/                     Route-level screens: Home, Services, Government, Search, etc.
├── components/                Reusable UI, layout, home, and section components
├── data/                      Site data and category definitions
│   ├── services.yaml          Service categories used by the Services navigation
│   ├── government.yaml        Government categories used by the Government section
│   └── navigation.ts          Top-level navbar and footer links
├── lib/                       Markdown/YAML loaders and shared utilities
├── i18n/                      Interface translations
└── types/                     Shared TypeScript types

public/                        Static images, icons, manifests, and locale assets
scripts/                       Content indexing and translation checks
docs/                          Technical notes, templates, and historical examples
terraform/                     Optional AWS deployment configuration
```

### How navigation and content are connected

The navbar does not discover files by itself:

- `src/data/navigation.ts` defines the top-level links and dropdown behavior.
- The Services dropdown gets its category names and slugs from `src/data/services.yaml`.
- Government categories come from `src/data/government.yaml`; the current navbar links to the Government landing route rather than exposing a Government dropdown.
- Each category's `content/<section>/<category>/index.yaml` defines the pages shown in that category.
- The matching Markdown file, such as `content/services/business/tax-registration.md`, contains the published page.
- `src/pages/` contains the React route shells. `src/pages/Document.tsx` renders an individual Markdown page; it is not where the page's editorial content belongs.

In short: edit `src/` for application behavior and `content/` for published civic information.

## Content contribution guide

### Update an existing page

1. Open the relevant `.md` file under `content/services/` or `content/government/`.
2. Keep one leading `#` title and a short introductory paragraph.
3. Use clear headings, short paragraphs, lists, and tables where they help residents scan the page.
4. Verify every office name, phone number, fee, requirement, schedule, and URL. If something is not verified, say so in the page instead of guessing.
5. Run `pnpm build` (or `npm run build`) and review the page locally.

### Add a page to an existing category

1. Create a lowercase, hyphenated Markdown file in the category folder.
2. Add its `name`, `slug`, and optional `description` to that folder's `index.yaml`.
3. Make the `slug` exactly match the filename without `.md`.
4. Keep the page focused on one service, office, document, or public-information topic.

Example:

```text
content/services/business/
├── index.yaml
└── apply-for-business-permit.md
```

```yaml
pages:
  - name: Apply for a business permit
    slug: apply-for-business-permit
    description: Steps and requirements for applying in Lazi.
```

### Add a new category

Add the category to the appropriate `src/data/services.yaml` or `src/data/government.yaml`, create its `content/<section>/<category>/index.yaml`, and register that index in `src/data/yamlLoader.ts`. If it should appear in the navbar, also update `src/data/navigation.ts` deliberately; category existence alone does not create a navbar link.

### Translations

English Markdown is the fallback. A localized page may sit beside it using the same slug, for example `tax-registration.fil.md`. Interface strings belong in `src/i18n/locales/`; public locale assets belong in `public/locales/`. Run the relevant `pnpm i18n:check` or `pnpm content:i18n:check` command when changing translations.

For longer writing and non-technical editing instructions, see [CONTENT-GUIDE.md](CONTENT-GUIDE.md) and [CONTENT-MANAGEMENT.md](CONTENT-MANAGEMENT.md). See [docs/service-guide-template.md](docs/service-guide-template.md) for a page template.

The translation workflow is defined by `scripts/translation-priority.json`. Run `pnpm i18n:check` (or `npm run i18n:check`) before submitting translation changes. Priority pages must have Filipino and Cebuano Markdown files; other pages may use the English fallback until they are translated.

## Repository hygiene

Commit source, content, documentation, and the single canonical `pnpm-lock.yaml`. Do not commit:

- `.env.local` or any secret environment file;
- `node_modules/`, `dist/`, or generated `public/search-index.json`;
- local Terraform state or `terraform.tfvars`;
- editor settings, logs, or other files already covered by `.gitignore`.

The canonical lockfile is `pnpm-lock.yaml`, but npm can be used locally. Do not commit a generated `package-lock.json` alongside it.

## Deployment and project notes

- [DEPLOYMENT-GUIDE.md](DEPLOYMENT-GUIDE.md) — deployment options and environment configuration.
- [docs/meilisearch.md](docs/meilisearch.md) — optional hosted search setup.
- [CHANGELOG.md](CHANGELOG.md) — project history.

BetterLazi was initialized from [Better Local Gov](https://github.com/iyanski/betterlocalgov) and uses the [BetterGov.ph](https://bettergov.ph/) design system. The project is released under [CC0 1.0](LICENSE).
