import { Link } from 'react-router';
import {
  Building2,
  CircleHelp,
  Grid2X2,
  Home,
  Landmark,
  type LucideIcon,
} from 'lucide-react';
import SEO from '../components/SEO';
import Container from '../components/ui/Container';
import { municipalOffices } from '../data/directory';
import { governmentCategories, serviceCategories } from '../data/yamlLoader';

type SitemapLink = { label: string; href: string };

type SitemapSectionData = {
  id: string;
  title: string;
  icon: LucideIcon;
  /** Landing page for the section. The heading links to it. */
  href?: string;
  links: SitemapLink[];
};

// Each destination appears once: section landing pages are the headings,
// so they are not repeated in the lists below them.
const sections: SitemapSectionData[] = [
  {
    id: 'general',
    title: 'Main navigation',
    icon: Home,
    links: [
      { label: 'Home', href: '/' },
      { label: 'Statistics', href: '/statistics' },
      { label: 'Barangays', href: '/barangays' },
      { label: 'Search', href: '/search' },
    ],
  },
  {
    id: 'services',
    title: 'Services',
    icon: Grid2X2,
    href: '/services',
    links: serviceCategories.categories.map(category => ({
      label: category.category,
      href: `/services/${category.slug}`,
    })),
  },
  {
    id: 'government',
    title: 'Government',
    icon: Landmark,
    href: '/government',
    links: [
      ...governmentCategories.categories.map(category => ({
        label: category.category,
        href: `/government/${category.slug}`,
      })),
      {
        label: 'Sangguniang Bayan',
        href: '/government/departments/legislative',
      },
    ],
  },
  {
    id: 'offices',
    title: 'Municipal offices',
    icon: Building2,
    href: '/directory',
    links: municipalOffices
      .map(office => ({
        label: office.name,
        href: `/directory#${office.id}`,
      }))
      .sort((a, b) => a.label.localeCompare(b.label)),
  },
  {
    id: 'help',
    title: 'Help and about',
    icon: CircleHelp,
    links: [
      { label: 'About BetterLazi', href: '/about' },
      { label: 'FAQs', href: '/faqs' },
      { label: 'Accessibility', href: '/accessibility' },
    ],
  },
];

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2';

export default function Sitemap() {
  return (
    <main className="flex-grow bg-ed-paper">
      <SEO title="Sitemap" />

      <header className="bg-ed-navy-2 py-8 text-white md:py-10">
        <Container>
          <div className="mx-auto max-w-5xl">
            <h1 className="m-0 font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
              Sitemap
            </h1>
            <p className="mt-2 max-w-xl text-base leading-relaxed text-white/80">
              Every page on BetterLazi, grouped by what you are looking for.
            </p>

            <nav aria-label="Sitemap sections" className="mt-5">
              <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                {sections.map(section => (
                  <li key={section.id} className="m-0">
                    <a
                      href={`#${section.id}`}
                      className={`flex min-h-11 items-center rounded-md border border-white/25 px-3.5 text-sm font-medium text-white no-underline hover:bg-white/10 focus-visible:ring-white focus-visible:ring-offset-ed-navy-2 ${focusRing}`}
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </Container>
      </header>

      <div className="py-6 md:py-10">
        <Container>
          <div className="mx-auto max-w-5xl divide-y divide-ed-ink/10">
            {sections.map(section => (
              <SitemapSection key={section.id} {...section} />
            ))}
          </div>
        </Container>
      </div>
    </main>
  );
}

function SitemapSection({
  id,
  title,
  icon: Icon,
  href,
  links,
}: SitemapSectionData) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="grid scroll-mt-24 gap-3 py-7 md:grid-cols-[14rem_1fr] md:gap-8"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-ed-navy text-white">
          <Icon className="h-4 w-4" aria-hidden="true" />
        </div>
        <h2
          id={headingId}
          className="m-0 font-display text-xl font-bold leading-10 text-ed-ink"
        >
          {href ? (
            <Link
              to={href}
              className={`rounded text-ed-navy underline decoration-ed-navy/30 underline-offset-4 hover:decoration-ed-navy focus-visible:ring-ed-navy ${focusRing}`}
            >
              {title}
            </Link>
          ) : (
            title
          )}
        </h2>
      </div>

      {/* CSS columns keep lists reading top to bottom, then across */}
      <ul className="m-0 list-none columns-1 gap-8 p-0 sm:columns-2 lg:columns-3">
        {links.map(link => (
          <li key={link.href} className="m-0 break-inside-avoid">
            <Link
              to={link.href}
              className={`flex min-h-11 items-center rounded py-2 text-sm leading-snug text-ed-ink no-underline underline-offset-4 hover:text-ed-navy hover:underline focus-visible:ring-ed-navy ${focusRing}`}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
