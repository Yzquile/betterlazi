import {
  ArrowUpRight,
  Building2,
  CircleHelp,
  Grid2X2,
  Home,
  Landmark,
  type LucideIcon,
} from 'lucide-react';
import { Link } from 'react-router';
import SEO from '../components/SEO';
import Container from '../components/ui/Container';
import { municipalOffices } from '../data/directory';
import { governmentCategories, serviceCategories } from '../data/yamlLoader';

const primaryLinks = [
  { label: 'Home', href: '/' },
  { label: 'Directory', href: '/directory' },
  { label: 'Barangays', href: '/barangays' },
  { label: 'Statistics', href: '/statistics' },
  { label: 'Services', href: '/services' },
  { label: 'Government', href: '/government' },
  { label: 'About BetterLazi', href: '/about' },
  { label: 'Search', href: '/search' },
  { label: 'FAQs', href: '/faqs' },
  { label: 'Accessibility', href: '/accessibility' },
];

const governmentLinks = [
  { label: 'Government home', href: '/government' },
  ...governmentCategories.categories.map(category => ({
    label: category.category,
    href: `/government/${category.slug}`,
  })),
  { label: 'Sangguniang Bayan', href: '/government/departments/legislative' },
];

export default function Sitemap() {
  return (
    <main className="flex-grow">
      <SEO title="Sitemap" />

      <section className="bg-ed-navy-2 py-10 text-white md:py-14">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold">
              <Landmark className="h-4 w-4" aria-hidden="true" />
              Navigation
            </span>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-[-0.03em] md:text-5xl">
              Sitemap
            </h1>
            <p className="mt-3 text-white/80 md:text-lg">
              Navigate all pages and services of BetterLazi
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-ed-paper py-12 md:py-16">
        <Container>
          <div className="space-y-14">
            <SitemapSection
              icon={Home}
              title="Main Navigation"
              links={primaryLinks}
              columns="sm:grid-cols-2 lg:grid-cols-5"
            />
            <SitemapSection
              icon={Grid2X2}
              title="Service Categories"
              links={[
                { label: 'All Services', href: '/services' },
                ...serviceCategories.categories.map(category => ({
                  label: category.category,
                  href: `/services/${category.slug}`,
                })),
              ]}
              columns="sm:grid-cols-2 lg:grid-cols-5"
            />
            <SitemapSection
              icon={Building2}
              title="Municipal Offices"
              links={municipalOffices.map(office => ({
                label: office.name,
                href: `/directory#${office.id}`,
              }))}
              columns="sm:grid-cols-2 lg:grid-cols-4"
            />
            <SitemapSection
              icon={Landmark}
              title="Government & Legislative"
              links={governmentLinks}
              columns="sm:grid-cols-2 lg:grid-cols-5"
            />
            <SitemapSection
              icon={CircleHelp}
              title="Resources"
              links={[
                { label: 'FAQs', href: '/faqs' },
                { label: 'Accessibility', href: '/accessibility' },
                { label: 'About BetterLazi', href: '/about' },
              ]}
              columns="sm:grid-cols-2 lg:grid-cols-5"
            />
          </div>
        </Container>
      </section>
    </main>
  );
}

function SitemapSection({
  icon: Icon,
  title,
  links,
  columns,
}: {
  icon: LucideIcon;
  title: string;
  links: Array<{ label: string; href: string }>;
  columns: string;
}) {
  return (
    <section>
      <div className="flex items-center gap-3 border-b border-ed-rule pb-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-ed-navy text-white">
          <Icon className="h-4 w-4" aria-hidden="true" />
        </div>
        <h2 className="font-display text-xl font-semibold text-ed-ink">
          {title}
        </h2>
      </div>
      <ul className={`mt-4 grid gap-2 ${columns}`}>
        {links.map(link => (
          <li key={`${title}-${link.href}`}>
            <Link
              className="group flex min-h-9 items-center gap-2 rounded-md border border-ed-rule bg-ed-paper px-3 py-2 text-sm text-ed-ink no-underline transition-colors hover:border-ed-navy hover:text-ed-navy"
              to={link.href}
            >
              <ArrowUpRight
                className="h-3.5 w-3.5 shrink-0 text-ed-ink-3 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
              <span>{link.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
