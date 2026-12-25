import Hero from '../components/sections/Hero';
import ServicesSection from '../components/home/ServicesSection';
import GovernmentActivitySection from '../components/home/GovernmentActivitySection';
import SEO from '../components/SEO';
import { Link } from 'react-router';
import Section from '../components/ui/Section';
import SectionHeader from '../components/ui/SectionHeader';
import { useTranslation } from 'react-i18next';
import { lazy, Suspense } from 'react';

const EssentialMap = lazy(() => import('../components/home/EssentialMap'));

const tasks = [
  ['clinic', '/directory?q=clinic'],
  ['hall', '/government/departments/executive'],
  ['training', '/services/education/apply-for-local-scholarships'],
  ['permit', '/services/business/renew-permits-and-pay-local-business-taxes'],
  [
    'emergency',
    '/services/disaster-preparedness/emergency-and-hazard-information',
  ],
];

const Home: React.FC = () => {
  const { t } = useTranslation('common');
  return (
    <>
      <SEO title="Home" />
      <main className="flex-grow">
        <Hero />
        <Section>
          <SectionHeader title={t('tasks.heading')} />
          <nav
            aria-label="Common tasks"
            className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
          >
            {tasks.map(([label, path]) => (
              <Link
                key={path}
                to={path}
                className="border border-ed-rule px-5 py-4 font-semibold text-ed-navy hover:border-ed-navy hover:underline"
              >
                {t('tasks.' + label)}
              </Link>
            ))}
            <Link to="/directory" className="px-5 py-4 text-ed-navy underline">
              {t('tasks.all')}
            </Link>
          </nav>
        </Section>
        <ServicesSection />
        <GovernmentActivitySection />
        <Section tone="tint">
          <SectionHeader title="Lazi and essential facilities" />
          <Suspense
            fallback={
              <p role="status" className="min-h-[360px]">
                Loading map…
              </p>
            }
          >
            <EssentialMap />
          </Suspense>
        </Section>
      </main>
    </>
  );
};

export default Home;
