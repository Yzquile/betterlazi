import { Link } from 'react-router';
import {
  ArrowRight,
  Building2,
  Grid2X2,
  Home,
  Landmark,
  Network,
  type LucideIcon,
} from 'lucide-react';
import SEO from '../components/SEO';
import { municipalOffices } from '../data/directory';
import { governmentCategories, serviceCategories } from '../data/yamlLoader';

type SitemapLink = { label: string; href: string };

type SitemapSectionData = {
  id: string;
  title: string;
  icon: LucideIcon;
  links: SitemapLink[];
};

const sections: SitemapSectionData[] = [
  {
    id: 'main',
    title: 'Main Navigation',
    icon: Home,
    links: [
      { label: 'Home', href: '/' },
      { label: 'Services', href: '/services' },
      { label: 'Government', href: '/government' },
      { label: 'Statistics', href: '/statistics' },
      { label: 'Directory', href: '/directory' },
      { label: 'Barangays', href: '/barangays' },
      { label: 'About BetterLazi', href: '/about' },
      { label: 'Search', href: '/search' },
      { label: 'FAQs', href: '/faqs' },
      { label: 'Accessibility', href: '/accessibility' },
    ],
  },
  {
    id: 'services',
    title: 'Service Categories',
    icon: Grid2X2,
    links: serviceCategories.categories.map(category => ({
      label: category.category,
      href: `/services/${category.slug}`,
    })),
  },
  {
    id: 'offices',
    title: 'Municipal Offices',
    icon: Building2,
    links: municipalOffices.map(office => ({
      label: office.name,
      href: `/directory#${office.id}`,
    })),
  },
  {
    id: 'government',
    title: 'Government & Legislative',
    icon: Landmark,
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
];

// Plain CSS, scoped under .smap, so the page does not depend on utility classes.
const styles = `
.smap { flex-grow: 1; background: #fff; color: #171a21; }
.smap-hero { padding: 48px 20px; text-align: center; color: #fff;
  background: var(--color-ed-navy-2); }
.smap-pill { display: inline-flex; align-items: center; gap: 8px; padding: 6px 16px;
  border-radius: 999px; background: rgba(255,255,255,.15); font-size: 13px; font-weight: 500; }
.smap .smap-hero h1 { margin: 16px 0 0; color: #fff; font-size: 32px; line-height: 1.2; }
.smap .smap-hero p { margin: 12px 0 0; color: rgba(255,255,255,.9); font-size: 16px; }
.smap-body { max-width: 1192px; margin: 0 auto; padding: 56px 20px 64px;
  display: flex; flex-direction: column; gap: 48px; }
.smap-head { display: flex; align-items: center; gap: 12px; margin-bottom: 24px;
  padding-bottom: 16px; border-bottom: 1px solid #e5e7eb; }
.smap-icon { display: flex; flex: none; align-items: center; justify-content: center;
  width: 36px; height: 36px; border-radius: 8px; background: #003399; color: #fff; }
.smap .smap-head h2 { margin: 0; color: #171a21; font-size: 18px; line-height: 1.3; }
.smap .smap-list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none;
  grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); }
.smap .smap-list li { margin: 0; }
.smap .smap-link { display: flex; align-items: center; gap: 10px; box-sizing: border-box;
  height: 100%; min-height: 44px; padding: 10px 14px; border: 1px solid #e5e7eb;
  border-radius: 8px; color: #171a21; font-size: 13px; line-height: 1.35;
  text-decoration: none; transition: border-color .15s, background-color .15s; }
.smap-link svg { flex: none; color: #6b7280; }
.smap .smap-link:hover { border-color: #003399; background: #f2f5fc; color: #003399; }
.smap-link:hover svg { color: #003399; }
.smap .smap-link:focus-visible { outline: 2px solid #003399; outline-offset: 2px; }
`;

export default function Sitemap() {
  return (
    <main className="smap">
      <SEO title="Sitemap" />
      <style>{styles}</style>

      <header className="smap-hero">
        <span className="smap-pill">
          <Network size={14} aria-hidden="true" />
          Navigation
        </span>
        <h1>Sitemap</h1>
        <p>Navigate all pages and services of BetterLazi</p>
      </header>

      <div className="smap-body">
        {sections.map(section => (
          <SitemapSection key={section.id} {...section} />
        ))}
      </div>
    </main>
  );
}

function SitemapSection({ id, title, icon: Icon, links }: SitemapSectionData) {
  const headingId = `${id}-heading`;

  return (
    <section aria-labelledby={headingId}>
      <div className="smap-head">
        <div className="smap-icon">
          <Icon size={17} aria-hidden="true" />
        </div>
        <h2 id={headingId}>{title}</h2>
      </div>

      <ul className="smap-list">
        {links.map(link => (
          <li key={link.href}>
            <Link to={link.href} className="smap-link">
              <ArrowRight size={14} strokeWidth={1.8} aria-hidden="true" />
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
