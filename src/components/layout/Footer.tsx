import React, { useEffect, useState } from 'react';
import { Boxes } from 'lucide-react';
import betterLaziLogo from '../../assets/betterlazi-icon-white.svg';
import { site } from '../../data/site';
import { footerNavigation } from '../../data/navigation';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import Container from '../ui/Container';

const linkClass =
  'text-white/80 no-underline transition-colors hover:text-white hover:underline';

const Footer: React.FC = () => {
  const { t } = useTranslation('common');
  const [visitCount, setVisitCount] = useState<number | null>(null);

  useEffect(() => {
    const visitKey = 'betterlazi-visit-counted';

    if (sessionStorage.getItem(visitKey)) {
      return;
    }

    sessionStorage.setItem(visitKey, 'true');

    fetch(
      'https://countapi.mileshilliard.com/api/v1/hit/betterlazi_site_visits'
    )
      .then(response => {
        if (!response.ok) {
          throw new Error('Unable to load visit count');
        }

        return response.json() as Promise<{ value: string | number }>;
      })
      .then(data => {
        const count = Number(data.value);

        if (Number.isFinite(count)) {
          setVisitCount(count);
        }
      })
      .catch(() => {
        // The footer remains useful when the optional counter is unavailable.
      });
  }, []);

  return (
    <footer className="mt-auto bg-ed-navy-ink pt-14 pb-7 text-sm text-white/75 max-md:pt-10">
      <Container>
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-[2fr_repeat(3,1fr)] max-md:gap-8 max-md:pb-8">
          <div>
            <div className="flex items-center gap-3">
              <img
                src={betterLaziLogo}
                alt=""
                aria-hidden="true"
                className="h-10 w-10 shrink-0 object-contain max-md:h-8 max-md:w-8"
              />
              <div>
                <div className="font-display text-lg font-bold text-white">
                  {t('site_name')}
                </div>
                <div className="eyebrow text-[10px] text-white/60">
                  Community portal
                </div>
              </div>
            </div>
            <p className="mt-4 max-w-[340px] leading-relaxed text-white/60">
              {site.description}
            </p>
          </div>

          {footerNavigation.mainSections.map(section => (
            <div key={section.title}>
              <h3 className="eyebrow mb-[18px] font-mono text-white">
                {section.title}
              </h3>
              <ul className="space-y-2.5">
                {section.links.map(link => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      target={link.target}
                      rel={link.rel}
                      className={linkClass}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-4 pt-6 text-[13px] md:flex-row md:items-center md:justify-between">
          <p className="text-white/60">{t('footer.copyright')}</p>
          <div className="flex flex-wrap items-center gap-x-1 gap-y-2 text-white/60">
            <Boxes aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
            <span>v1.0.0</span>
            <span
              className="inline-flex items-center gap-1.5"
              title="Site visits"
            >
              <span className="ps-5">
                {visitCount === null ? '—' : visitCount.toLocaleString()} visits
              </span>
            </span>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
