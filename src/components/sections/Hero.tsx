import { useTranslation } from 'react-i18next';
import Container from '../ui/Container';

import { site } from '../../data/site';

// Put the photo in public/images/ and keep the credit matched to it.
const PHOTO = '/images/lazi-church.jpg';
const CREDIT = {
  text: 'Photo credit: Wikimedia Commons',
  href: 'https://commons.wikimedia.org/wiki/File:Lazi_Church_of_Siquijor.jpg',
};

// Band Navy masthead: photo under a flat navy tint (no gradient), wave at the foot.
export default function Hero() {
  const { t } = useTranslation();
  return (
    <section className="relative overflow-hidden bg-ed-navy-2 pb-32 pt-16 text-white md:pb-44 md:pt-24">
      <img
        src={PHOTO}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-ed-navy-2/70" aria-hidden="true" />

      <Container>
        <div className="relative max-w-[850px] animate-fade-in">
          <p className="eyebrow text-white/90">
            {site.province}, {site.region}
          </p>
          <h1 className="mt-6 font-display text-[clamp(36px,6vw,72px)] font-bold leading-[1.02] tracking-[-0.02em] text-white">
            {site.government}
          </h1>
          <p className="mt-5 max-w-[720px] text-lg leading-relaxed text-white max-md:text-base">
            {t('hero.subtitle')}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="/services"
              className="rounded-md bg-white px-6 py-3 font-semibold text-ed-navy-2"
            >
              {t('hero.services', 'Browse services')}
            </a>
            <a
              href="/directory"
              className="rounded-md border-2 border-white px-6 py-3 font-semibold text-white"
            >
              {t('hero.directory', 'Find an office')}
            </a>
          </div>
        </div>
      </Container>

      <a
        href={CREDIT.href}
        className="absolute right-3 top-2 text-[10px] text-white/80 underline"
      >
        {CREDIT.text}
      </a>

      {/* Waves: two faded layers, then a solid one matching the white section below */}
      <svg
        className="absolute -bottom-px left-0 h-16 w-full md:h-28"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill="white"
          opacity="0.25"
          d="M0 30C240 90 480 110 760 80S1200 0 1440 20V120H0Z"
        />
        <path
          fill="white"
          opacity="0.45"
          d="M0 50C280 110 560 120 820 95S1220 25 1440 40V120H0Z"
        />
        <path
          fill="white"
          d="M0 70C300 125 600 125 880 105S1240 45 1440 60V120H0Z"
        />
      </svg>
    </section>
  );
}
