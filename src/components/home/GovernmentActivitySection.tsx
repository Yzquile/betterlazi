import {
  ArrowUpRight,
  PhilippinePeso,
  Building2,
  Calculator,
  ChartNoAxesCombined,
  Clock3,
  Construction,
  ContactRound,
  FileText,
  Flame,
  HeartHandshake,
  HeartPulse,
  House,
  Landmark,
  Mail,
  Star,
  Ship,
  ShieldAlert,
  TriangleAlert,
  Users,
  Vote,
  Wheat,
  type LucideIcon,
} from 'lucide-react';
import { Link } from 'react-router';
import Container from '../ui/Container';
import Section from '../ui/Section';
import { useTranslation } from '../../hooks/useTranslation';
import { municipalOffices } from '../../data/directory';
import { governmentOfficials } from '../../data/yamlLoader';

interface GovernmentActivitySectionProps {
  title?: string;
  description?: string;
}

const badgeClass =
  'inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold';

const officeIcons: Record<string, LucideIcon> = {
  PhilippinePeso,
  Calculator,
  ChartNoAxesCombined,
  Construction,
  ContactRound,
  FileText,
  Flame,
  HeartHandshake,
  HeartPulse,
  House,
  Landmark,
  Ship,
  ShieldAlert,
  TriangleAlert,
  Vote,
  Wheat,
};

export default function GovernmentActivitySection({
  title,
  description,
}: GovernmentActivitySectionProps = {}) {
  const { t } = useTranslation();
  const officeCount = municipalOffices.length;

  return (
    <main className="flex-grow">
      <section className="bg-ed-navy-2 py-16 text-white md:py-24">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <span className={`${badgeClass} bg-white/15 text-white`}>
              <Building2 className="h-4 w-4" aria-hidden="true" />
              {t('navbar.government')}
            </span>
            <h1 className="mt-7 font-display text-[clamp(36px,6vw,64px)] font-bold leading-[1.05] tracking-[-0.03em] text-white">
              {title || 'Government Structure & Officials'}
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl">
              {description ||
                'Meet the leadership and offices serving the Municipality of Lazi.'}
            </p>
          </div>
        </Container>
      </section>

      <Section className="!py-8 md:!py-16">
        <Container>
          <div className="text-center">
            <span className={`${badgeClass} bg-ed-navy text-white`}>
              <Star className="h-4 w-4" aria-hidden="true" />
              Executive Branch
            </span>
            <h2 className="mt-6 font-display text-3xl font-bold text-ed-ink md:text-4xl">
              Municipal Leadership
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-ed-ink-2">
              The municipal officials responsible for carrying out local
              programs and public services for the {governmentOfficials.term}{' '}
              term.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {governmentOfficials.executive.map(official => (
              <Link
                key={official.role}
                to={official.href}
                className="group overflow-hidden rounded-xl border border-ed-rule bg-ed-paper no-underline transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="bg-ed-navy px-6 py-7 text-center text-white md:px-8">
                  <span className="inline-flex rounded-full bg-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-white/90">
                    {official.role}
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-bold md:text-3xl text-white">
                    {official.name}
                  </h3>
                </div>
                <div className="space-y-3 p-6 md:p-8">
                  <div className="flex items-center gap-3 bg-ed-paper-2 px-4 py-3 text-sm text-ed-ink-2">
                    <Mail
                      className="h-4 w-4 shrink-0 text-ed-navy"
                      aria-hidden="true"
                    />
                    <span>Official record and source information</span>
                  </div>
                  <div className="flex items-center gap-3 bg-ed-paper-2 px-4 py-3 text-sm text-ed-ink-2">
                    <Clock3
                      className="h-4 w-4 shrink-0 text-ed-navy"
                      aria-hidden="true"
                    />
                    <span>Term: {governmentOfficials.term}</span>
                  </div>
                  <span className="inline-flex items-center gap-2 pt-2 font-semibold text-ed-navy group-hover:underline">
                    View official record
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      <section className="bg-ed-paper-2 py-8 md:py-16">
        <Container>
          <div className="text-center">
            <span
              className={`${badgeClass} border border-ed-rule bg-ed-paper-3 text-ed-navy`}
            >
              <Users className="h-4 w-4" aria-hidden="true" />
              Legislative Branch
            </span>
            <h2 className="mt-6 font-display text-3xl font-bold text-ed-ink md:text-4xl">
              {governmentOfficials.legislative.title}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-ed-ink-2">
              {governmentOfficials.legislative.description}
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {governmentOfficials.legislative.members.map((member, index) => {
              const content = (
                <>
                  <span className="text-xs font-bold uppercase tracking-[0.12em] text-ed-ink-3">
                    Member {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-ed-ink group-hover:text-ed-navy">
                    {member.name}
                  </h3>
                  <p className="mt-2 text-sm text-ed-ink-2">{member.role}</p>
                  {/* {!member.href && (
                    <p className="mt-4 text-xs text-ed-ink-3">
                      Details pending verification
                    </p>
                  )} */}
                </>
              );
              const className =
                'group rounded-lg border border-ed-rule border-l-4 border-l-ed-green bg-ed-paper p-5 no-underline transition-colors ' +
                (member.href
                  ? 'hover:border-ed-navy hover:bg-white'
                  : 'cursor-default');

              return member.href ? (
                <Link key={member.name} to={member.href} className={className}>
                  {content}
                </Link>
              ) : (
                <article key={member.name} className={className}>
                  {content}
                </article>
              );
            })}
          </div>

          <p className="mt-8 text-center text-sm text-ed-ink-2">
            Committee assignments, ex-officio representatives, and session
            schedules remain subject to confirmation.
          </p>
        </Container>
      </section>

      <Section tone="tint" className="!py-8 md:!py-16">
        <Container>
          <div className="text-center">
            <span
              className={`${badgeClass} border border-ed-rule bg-ed-paper-3 text-ed-navy`}
            >
              <Building2 className="h-4 w-4" aria-hidden="true" />
              Municipal Offices
            </span>
            <h2 className="mt-6 font-display text-3xl font-bold text-ed-ink md:text-4xl">
              Department Heads &amp; Key Offices
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-ed-ink-2">
              {officeCount} offices currently listed in BetterLazi’s public
              directory. Head names are added when confirmed from a primary
              source.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {municipalOffices.map(office => {
              const OfficeIcon = office.icon
                ? officeIcons[office.icon] || Building2
                : Building2;

              return (
                <Link
                  key={office.id}
                  to={office.guides[0]?.path || '/services'}
                  className="group flex min-h-52 flex-col rounded-lg border border-ed-rule bg-ed-paper p-6 no-underline transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-ed-paper-3 text-ed-navy">
                      <OfficeIcon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div>
                      {office.shortName && (
                        <p className="text-xs font-bold uppercase tracking-[0.12em] text-ed-navy">
                          {office.shortName}
                        </p>
                      )}
                      <h3 className="mt-1 font-display text-xl font-semibold text-ed-ink group-hover:text-ed-navy">
                        {office.name}
                      </h3>
                    </div>
                  </div>
                  <p className="mt-5 text-sm leading-relaxed text-ed-ink-2">
                    {office.description}
                  </p>
                  <span className="mt-auto pt-5 font-semibold text-ed-navy group-hover:underline">
                    View Services{' '}
                    <ArrowUpRight
                      className="ml-1 inline h-4 w-4"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              );
            })}
          </div>

          <p className="mt-10 text-center text-sm text-ed-ink-2">
            Officials and elected members: {governmentOfficials.source.label}.{' '}
            <a
              href={governmentOfficials.source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              View the source directory
            </a>
            .
          </p>
        </Container>
      </Section>
    </main>
  );
}
