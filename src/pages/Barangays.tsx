import { Link, useSearchParams } from 'react-router';
import { MapPin } from 'lucide-react';
import SEO from '../components/SEO';
import Section from '../components/ui/Section';
import { barangays, barangaySource } from '../data/barangays';

export default function Barangays() {
  const [params, setParams] = useSearchParams();
  const query = params.get('q') ?? '';
  const matches = barangays.filter(item =>
    item.name.toLowerCase().includes(query.toLowerCase().trim())
  );
  const totalPopulation = barangays.reduce(
    (sum, item) => sum + item.population,
    0
  );

  return (
    <main className="flex-grow">
      <SEO title="Barangays of Lazi" />
      <Section>
        <p className="eyebrow text-ed-navy">Lazi, Siquijor</p>
        <h1 className="mt-2 font-display text-4xl font-bold">
          Barangays of Lazi
        </h1>
        <p className="mt-3 max-w-3xl">
          Browse all 18 barangays by name and open a profile for population,
          mapped boundary and currently published public records.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="border border-ed-rule p-4">
            <p className="text-sm text-ed-ink-2">Barangays</p>
            <p className="font-display text-2xl font-bold">
              {barangays.length}
            </p>
          </div>
          <div className="border border-ed-rule p-4">
            <p className="text-sm text-ed-ink-2">Population total</p>
            <p className="font-display text-2xl font-bold">
              {totalPopulation.toLocaleString()}
            </p>
          </div>
          <div className="border border-ed-rule p-4">
            <p className="text-sm text-ed-ink-2">Mapped boundaries</p>
            <p className="font-display text-2xl font-bold">
              {barangays.length}
            </p>
          </div>
        </div>
        <label htmlFor="barangay-search" className="mt-8 block font-semibold">
          Search barangays
        </label>
        <input
          id="barangay-search"
          type="search"
          value={query}
          onChange={event =>
            setParams(event.target.value ? { q: event.target.value } : {}, {
              replace: true,
            })
          }
          placeholder="Barangay name"
          className="mt-2 min-h-11 w-full max-w-xl border border-ed-rule-strong bg-ed-paper px-4 py-3"
        />
        <p role="status" className="my-4">
          {matches.length} of {barangays.length} barangays
        </p>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {matches.map(item => (
            <article key={item.psgc} className="border border-ed-rule p-5">
              <h2 className="flex items-center gap-2 font-display text-xl font-semibold">
                <MapPin
                  className="h-5 w-5 shrink-0 text-ed-navy"
                  aria-hidden="true"
                />
                <span>{item.name}</span>
              </h2>
              <p className="mt-2 text-sm">
                Population: {item.population.toLocaleString()}
              </p>
              <p className="mt-1 text-sm text-ed-ink-2">PSGC {item.psgc}</p>
              <Link
                className="mt-4 inline-block text-ed-navy underline"
                to={`/barangays/${item.psgc}`}
              >
                View barangay profile
              </Link>
            </article>
          ))}
        </div>
        <p className="mt-8 text-sm text-ed-ink-2">
          Boundary and population source:{' '}
          <a className="text-ed-navy underline" href={barangaySource}>
            NAMRIA and PSA through OCHA COD-AB
          </a>
          . Population figures and boundaries should be checked against the
          latest PSA release before official use.
        </p>
      </Section>
    </main>
  );
}
