import { useSearchParams, Link } from 'react-router';
import data from '../data/schools.json';
import SEO from '../components/SEO';
import Section from '../components/ui/Section';
import CorrectionLink from '../components/CorrectionLink';

export default function Schools() {
  const [params, setParams] = useSearchParams();
  const query = params.get('q') ?? '';
  const terms = query.toLowerCase().trim().split(/\s+/);
  const matches = data.schools.filter(school =>
    terms.every(term =>
      [
        school.name,
        school.schoolId,
        school.locality,
        school.sector,
        ...school.levels,
      ]
        .join(' ')
        .toLowerCase()
        .includes(term)
    )
  );
  return (
    <main className="flex-grow">
      <SEO title="Schools in Lazi" />
      <Section>
        <h1 className="font-display text-4xl font-bold">Schools in Lazi</h1>
        <p className="mt-3 max-w-3xl">
          Find schools by name, school ID, level or locality. Confirm current
          enrollment arrangements with the school or the Schools Division of
          Siquijor.
        </p>
        <label htmlFor="school-search" className="mt-6 block font-semibold">
          Search schools
        </label>
        <input
          id="school-search"
          type="search"
          value={query}
          onChange={event =>
            setParams(event.target.value ? { q: event.target.value } : {}, {
              replace: true,
              preventScrollReset: true,
            })
          }
          placeholder="School name, barangay or school ID"
          className="mt-2 min-h-11 w-full max-w-xl border border-ed-rule-strong bg-ed-paper px-4 py-3"
        />
        <p role="status" className="my-4">
          {matches.length} schools
          {!matches.length && ' · Try another school name or locality.'}
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          {matches.map(school => (
            <article
              id={school.id}
              key={school.id}
              className="scroll-mt-40 border border-ed-rule p-5"
            >
              <h2 className="font-display text-xl font-semibold">
                {school.name}
              </h2>
              <p className="mt-2">
                {school.sector} · {school.levels.join(', ')}
              </p>
              <p>
                {school.barangay || 'Reported locality: ' + school.locality},
                Lazi
              </p>
              {!school.psgc && (
                <p className="mt-2 text-sm text-ed-ink-2">
                  Barangay assignment awaiting confirmation.
                </p>
              )}
              <p className="mt-2 text-sm">
                {school.schoolId
                  ? 'School ID ' + school.schoolId
                  : 'School ID awaiting confirmation.'}
              </p>
              <p className="mt-3 text-sm text-ed-ink-2">
                {school.primaryConfirmed
                  ? 'Name and ID matched to the DepEd NIR directory on 12 December 2026.'
                  : 'Listed in the supplied school data exported 17 November 2026. Current details await primary-source confirmation.'}
              </p>
              <div className="mt-3">
                <CorrectionLink title={school.name} anchor={school.id} />
              </div>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm text-ed-ink-2">
          <a
            className="text-ed-navy underline"
            href={data.metadata.primarySource}
          >
            DepEd NIR school directory
          </a>
          {' · '}
          <a className="text-ed-navy underline" href={data.metadata.source}>
            School record source and export
          </a>
          . Location details come from the supplied school list and may need
          confirmation.
        </p>
        <Link
          className="mt-4 inline-block text-ed-navy underline"
          to="/services/education"
        >
          Education guides
        </Link>
      </Section>
    </main>
  );
}
