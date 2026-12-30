import type { NavigationItem } from '../types';
import { serviceCategories as servicesData } from './yamlLoader';

interface Subcategory {
  name: string;
  slug: string;
}

interface Category {
  category: string;
  slug: string;
  description: string;
  navigationDescription?: string;
  subcategories: Subcategory[];
}

export const mainNavigation: NavigationItem[] = [
  { label: 'Directory', href: '/directory' },
  { label: 'Barangays', href: '/barangays' },
  { label: 'Statistics', href: '/statistics' },
  {
    label: 'Services',
    href: '/services',
    children: (servicesData.categories as Category[]).map(category => ({
      label: category.category,
      href: `/services/${category.slug}`,
      description: category.navigationDescription ?? category.description,
    })),
  },
  {
    label: 'Government',
    href: '/government',
  },
];

export const footerNavigation: {
  mainSections: Array<{
    title: string;
    links: NavigationItem[];
  }>;
} = {
  mainSections: [
    {
      title: 'About',
      links: [
        { label: 'About BetterLazi', href: '/about' },
        {
          label: 'Github Repository',
          href: 'https://github.com/yzquile/betterlazi',
          target: '_blank',
          rel: 'noopener noreferrer',
        },
      ],
    },
    {
      title: 'Services',
      links: [
        { label: 'All Services', href: '/services' },
        ...(servicesData.categories as Category[])
          .slice(0, 6)
          .map(category => ({
            label: category.category,
            href: `/services/${category.slug}`,
            description: category.navigationDescription ?? category.description,
          })),
      ],
    },
    {
      title: 'Resources',
      links: [
        { label: 'Sitemap', href: '/sitemap' },
        { label: 'Accessibility', href: '/accessibility' },
        { label: 'FAQs', href: '/faqs' },
      ],
    },
  ],
};
