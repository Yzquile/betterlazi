import { BarChart3, ExternalLink, MapPin, Users } from 'lucide-react';
import type { ReactNode } from 'react';
import SEO from '../components/SEO';
import Container from '../components/ui/Container';
import Section from '../components/ui/Section';
import { Heading } from '../components/ui/Heading';

const PSA = 'https://psa.gov.ph/';

const metrics = [
  { value: '23,092', label: 'Population', note: '2024 Census', icon: Users },
  { value: '18', label: 'Barangays', note: 'PSGC', icon: MapPin },
  {
    value: '70.64 km²',
    label: 'Land area',
    note: 'Municipal profile',
    icon: MapPin,
  },
  { value: '4th', label: 'Income class', note: 'PSA PSGC', icon: BarChart3 },
];

const history: [string, number][] = [
  ['2000', 18314],
  ['2007', 19440],
  ['2010', 20024],
  ['2015', 20490],
  ['2020', 22488],
  ['2024', 23092],
];

const barangays: [string, string, number][] = [
  ['Campalanas', '1806103001', 2277],
  ['Cangclaran', '1806103002', 616],
  ['Cangomantong', '1806103003', 1133],
  ['Capalasanan', '1806103004', 1317],
  ['Catamboan', '1806103005', 1823],
  ['Gabayan', '1806103006', 2159],
  ['Kimba', '1806103007', 878],
  ['Kinamandagan', '1806103008', 1043],
  ['Lower Cabangcalan', '1806103009', 1069],
  ['Nagerong', '1806103010', 1663],
  ['Po-o', '1806103011', 762],
  ['Simacolong', '1806103012', 2269],
  ['Tagmanocan', '1806103013', 973],
  ['Talayong', '1806103014', 674],
  ['Tigbawan', '1806103015', 1646],
  ['Tignao', '1806103016', 960],
  ['Upper Cabangcalan', '1806103017', 774],
  ['Ytaya', '1806103018', 1056],
];

const poverty: [string, number][] = [
  ['2012', 28.63],
  ['2015', 35.77],
  ['2018', 20.3],
  ['2021', 9.41],
];

function HorizontalBars({
  rows,
  unit = '',
}: {
  rows: [string, number][];
  unit?: string;
}) {
  const max = Math.max(...rows.map(([, value]) => value));
  return (
    <div className="space-y-4" role="list">
      {rows.map(([label, value]) => (
        <div
          key={label}
          role="listitem"
          className="grid grid-cols-[minmax(6rem,9rem)_1fr_auto] items-center gap-3 text-sm"
        >
          <span className="truncate text-ed-ink-2">{label}</span>
          <div className="h-3 overflow-hidden bg-ed-paper-3" aria-hidden="true">
            <div
              className="h-full bg-ed-navy"
              style={{ width: `${(value / max) * 100}%` }}
            />
          </div>
          <span className="w-16 text-right font-semibold tabular-nums text-ed-ink">
            {value.toLocaleString()}
            {unit}
          </span>
        </div>
      ))}
    </div>
  );
}

function DataSection({
  title,
  description,
  source,
  children,
}: {
  title: string;
  description: string;
  source: ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-ed-rule py-10 first:border-t-0 md:py-12">
      <div className="mb-7 max-w-2xl">
        <Heading level={2} className="mb-2">
          {title}
        </Heading>
        <p className="text-ed-ink-2">{description}</p>
      </div>
      {children}
      <p className="mt-6 text-sm text-ed-ink-2">Source: {source}</p>
    </section>
  );
}

export default function Statistics() {
  const ranked = [...barangays].sort((a, b) => b[2] - a[2]);
  const populationChange = (
    (history[history.length - 1][1] / history[history.length - 2][1] - 1) *
    100
  ).toFixed(1);

  return (
    <main>
      <SEO
        title="Statistics of Lazi"
        description="Population, barangay, poverty and municipal statistics for Lazi, Siquijor."
      />
      <section className="bg-ed-navy-2 py-14 text-white md:py-20">
        <Container>
          <div className="max-w-3xl">
            <p className="mb-4 font-semibold text-white/75">Lazi, Siquijor</p>
            <Heading className="mb-5 text-white">Lazi in numbers</Heading>
            <p className="max-w-2xl text-lg leading-relaxed text-white/85">
              A quick view of the municipality’s population, communities, land
              area and local indicators, gathered from published public sources.
            </p>
            <p className="mt-4 text-sm text-white/70">
              Municipal PSGC: 1806103000 · 18 barangays
            </p>
          </div>
        </Container>
      </section>

      <Section className="!py-0" tone="paper">
        <div className="grid border-x border-b border-ed-rule sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map(({ value, label, note, icon: Icon }) => (
            <div
              key={label}
              className="border-b border-ed-rule p-6 sm:nth-[odd]:border-r lg:border-b-0 lg:border-r lg:last:border-r-0"
            >
              <Icon className="mb-7 h-5 w-5 text-ed-navy" aria-hidden="true" />
              <p className="font-display text-3xl font-bold tracking-tight text-ed-ink md:text-4xl">
                {value}
              </p>
              <p className="mt-2 font-semibold text-ed-ink">{label}</p>
              <p className="mt-1 text-sm text-ed-ink-2">{note}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="tint" className="!pt-4 md:!pt-8">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_.85fr]">
          <DataSection
            title="Population growth"
            description="Lazi’s population grew from 20,024 residents in 2010 to 23,092 on 1 July 2024."
            source={
              <>
                <a
                  href="https://rsso07.psa.gov.ph/system/files/publication/February%202024%20QuickStat%20-%20Siquijor.pdf#page=1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                >
                  PSA Siquijor historical counts
                </a>{' '}
                and the{' '}
                <a
                  href="https://rssonir.psa.gov.ph/content/highlights-population-municipality-lazi-siquijor-province-2024-census-population-popcen"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                >
                  PSA 2024 census release
                </a>
              </>
            }
          >
            <div className="mb-7 flex items-end gap-3">
              <span className="font-display text-4xl font-bold text-ed-navy">
                +{populationChange}%
              </span>
              <span className="pb-1 text-sm text-ed-ink-2">
                from 2020 to 2024
              </span>
            </div>
            <HorizontalBars rows={history} />
          </DataSection>
          <DataSection
            title="Poverty incidence"
            description="Published municipal estimates show a decline in poverty incidence by 2021."
            source="PSA city and municipal poverty estimates"
          >
            <HorizontalBars rows={poverty} unit="%" />
          </DataSection>
        </div>
      </Section>

      <Section>
        <DataSection
          title="Population by barangay"
          description="The 2024 Census population count for Lazi’s 18 barangays, ranked from largest to smallest. The PSA municipal directory lists these barangays as of 31 July 2025."
          source={
            <a
              href="https://psa.gov.ph/classification/psgc/barangays/1806103000"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              PSA geographic directory for Lazi
            </a>
          }
        >
          <div className="grid gap-x-10 gap-y-4 lg:grid-cols-2">
            {ranked.map(([name, psgc, value], index) => {
              const max = ranked[0][2];
              return (
                <div
                  key={name}
                  className="grid grid-cols-[2rem_minmax(9rem,12rem)_1fr_4rem] items-center gap-3 text-sm"
                >
                  <span className="text-right font-semibold text-ed-ink-2">
                    {index + 1}
                  </span>
                  <span className="min-w-0 truncate">
                    <span className="block truncate">{name}</span>
                    <span className="block text-xs text-ed-ink-2">{psgc}</span>
                  </span>
                  <div className="h-2 bg-ed-paper-3" aria-hidden="true">
                    <div
                      className="h-full bg-ed-navy"
                      style={{ width: `${(value / max) * 100}%` }}
                    />
                  </div>
                  <span className="text-right font-semibold tabular-nums">
                    {value.toLocaleString()}
                  </span>
                </div>
              );
            })}
          </div>
        </DataSection>

        <DataSection
          title="Municipal revenue"
          description="The reported municipal revenue figure below is provided as a reference and should be verified against the latest BLGF or municipal records."
          source="Wikipedia; verify with BLGF"
        >
          <div className="flex flex-wrap items-end gap-3">
            <span className="font-display text-5xl font-bold text-ed-navy">
              ₱143.4M
            </span>
            <span className="pb-1 text-ed-ink-2">2022</span>
          </div>
        </DataSection>
      </Section>

      <Section tone="navy" className="!py-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-2xl font-bold text-white">
              Explore the source data
            </h2>
            <p className="mt-2 text-white/75">
              Check the Philippine Statistics Authority for official releases
              and updated figures.
            </p>
          </div>
          <a
            href={PSA}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 self-start bg-white px-5 py-3 font-semibold text-ed-navy no-underline hover:bg-ed-navy-tint"
          >
            Visit PSA <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </Section>
    </main>
  );
}
