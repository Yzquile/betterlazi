import type { DocumentHeading } from '../../lib/headings';

/**
 * "On this page" contents for long documents, after the BetterGov.ph guide
 * pages: sticky beside the article on large screens, collapsible on mobile.
 */
export default function OnThisPage({
  headings,
}: {
  headings: DocumentHeading[];
}) {
  return (
    <aside className="print:hidden lg:sticky lg:top-[calc(var(--header-height,0px)+2rem)] lg:max-h-[calc(100vh-var(--header-height,0px)-4rem)] lg:overflow-y-auto">
      <details className="mb-6 border-y border-ed-rule lg:hidden">
        <summary className="min-h-11 cursor-pointer py-3 font-semibold text-ed-navy">
          On this page
        </summary>
        <nav aria-label="Page sections" className="pb-4">
          <ul>
            {headings.map((heading, i) => (
              <li key={`${heading.id}-${i}`}>
                <a
                  href={`#${heading.id}`}
                  className="block min-h-11 py-3 text-sm text-ed-ink-2 hover:underline"
                >
                  {heading.text}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </details>
      <nav
        aria-labelledby="on-this-page"
        className="hidden border-t-2 border-ed-navy pt-4 lg:block"
      >
        <span id="on-this-page" className="eyebrow text-ed-navy">
          On this page
        </span>
        <ul className="mt-4 space-y-3 text-sm">
          {headings.map((heading, i) => (
            <li key={`${heading.id}-${i}`}>
              <a
                href={`#${heading.id}`}
                className="text-ed-ink-2 no-underline hover:text-ed-navy hover:underline"
              >
                {heading.text}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
