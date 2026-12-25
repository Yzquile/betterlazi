import React from 'react';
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
                    <Link to={link.href} className={linkClass}>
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
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link to={site.repository} className={linkClass}>
              Contribute on GitHub
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
