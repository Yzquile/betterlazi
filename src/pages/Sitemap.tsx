import { Link } from 'react-router';
import SEO from '../components/SEO';
import Section from '../components/ui/Section';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import { governmentCategories, serviceCategories } from '../data/yamlLoader';

const linkClass =
  'text-ed-navy underline underline-offset-4 hover:no-underline';

const primaryLinks = [
  { label: 'Home', href: '/' },
  { label: 'Directory', href: '/directory' },
  { label: 'Barangays', href: '/barangays' },
  { label: 'Statistics', href: '/statistics' },
  { label: 'Government', href: '/government' },
  { label: 'About BetterLazi', href: '/about' },
  { label: 'Search', href: '/search' },
];

export default function Sitemap() {
  return (
    <main className="flex-grow">
      <SEO title="Sitemap" />
      <Section>
        <Breadcrumbs />
        <div className="max-w-3xl">
          <h1 className="mt-6 font-display text-4xl font-bold">Sitemap</h1>
          <p className="mt-4 text-lg leading-relaxed text-ed-ink-2">
            Find the main sections and published guides available on BetterLazi.
          </p>
        </div>
      </Section>

      <Section tone="tint">
        <div className="grid gap-10 md:grid-cols-3">
          <SitemapSection title="Explore BetterLazi" links={primaryLinks} />
          <SitemapSection
            title="Services"
            links={[
              { label: 'All Services', href: '/services' },
              ...serviceCategories.categories.map(category => ({
                label: category.category,
                href: `/services/${category.slug}`,
              })),
            ]}
          />
          <SitemapSection
            title="Government"
            links={[
              { label: 'Government home', href: '/government' },
              ...governmentCategories.categories.map(category => ({
                label: category.category,
                href: `/government/${category.slug}`,
              })),
            ]}
          />
        </div>
      </Section>
    </main>
  );
}

function SitemapSection({
  title,
  links,
}: {
  title: string;
  links: Array<{ label: string; href: string }>;
}) {
  return (
    <section>
      <h2 className="font-display text-2xl font-semibold">{title}</h2>
      <ul className="mt-4 space-y-3">
        {links.map(link => (
          <li key={link.href}>
            <Link className={linkClass} to={link.href}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
