import { useSearchParams, Link } from 'react-router';
import { offices } from '../data/directory';
import SEO from '../components/SEO';
import Section from '../components/ui/Section';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import CorrectionLink from '../components/CorrectionLink';

export default function Directory() {
  const [params, setParams] = useSearchParams();
  const query = params.get('q') ?? '';
  const terms = query.trim().toLowerCase().split(/\s+/);
  const matches = offices.filter(office => {
    const text = [
      office.name,
      office.barangay,
      office.psgc,
      office.keywords,
      ...office.guides.map(guide => guide.label),
    ]
      .join(' ')
      .toLowerCase();
    return terms.every(term => text.includes(term));
  });
  return (
    <main className="flex-grow">
      <SEO title="Office and facility directory" />
      <Section>
        <Breadcrumbs />
        <h1 className="my-6 font-display text-4xl font-bold">
          Office and facility directory
        </h1>
        <p className="mb-5">
          <Link className="text-ed-navy underline" to="/schools">
            Find a school in Lazi
          </Link>
        </p>
        <label htmlFor="directory-search" className="block font-semibold">
          Search by office, service or barangay
        </label>
        <input
          id="directory-search"
          type="search"
          value={query}
          placeholder="e.g. check-up, scholarship or Tigbawan"
          onChange={event =>
            setParams(event.target.value ? { q: event.target.value } : {}, {
              replace: true,
              preventScrollReset: true,
            })
          }
          className="mt-2 w-full max-w-xl border border-ed-rule-strong bg-ed-paper px-4 py-3"
        />
        <p role="status" className="my-4 text-sm text-ed-ink-2">
          {matches.length
            ? `${matches.length} ${matches.length === 1 ? 'entry' : 'entries'}`
            : 'No matching entries. Try a service name or another barangay.'}
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          {matches.map(office => (
            <article
              id={office.id}
              key={office.id}
              className="min-w-0 scroll-mt-32 border border-ed-rule p-6"
            >
              <h2 className="font-display text-xl font-semibold">
                {office.name}
              </h2>
              {office.shortName && (
                <p className="mt-1 text-sm font-semibold text-ed-navy">
                  {office.shortName}
                </p>
              )}
              <p className="mt-1">{office.barangay}, Lazi, Siquijor</p>
              {office.description && (
                <p className="mt-3 text-sm text-ed-ink-2">
                  {office.description}
                </p>
              )}
              {'note' in office && (
                <p className="mt-3 text-sm text-ed-ink-2">{office.note}</p>
              )}
              <div className="my-4 flex flex-wrap gap-x-4 gap-y-2 text-ed-navy underline">
                {office.phones.map(phone => (
                  <a
                    key={phone}
                    href={'tel:+63' + phone.replace(/\D/g, '').slice(1)}
                  >
                    {phone}
                  </a>
                ))}
                {office.email && (
                  <a className="break-all" href={'mailto:' + office.email}>
                    {office.email}
                  </a>
                )}
              </div>
              <ul className="space-y-1">
                {office.guides.map(guide => (
                  <li key={guide.path}>
                    <Link className="text-ed-navy underline" to={guide.path}>
                      {guide.label}
                    </Link>
                  </li>
                ))}
              </ul>
              {(office.source || office.checked) && (
                <p className="mt-5 text-sm text-ed-ink-2">
                  <a className="underline" href={office.url ?? '#'}>
                    {office.source ?? 'Municipal office list'}
                  </a>
                  {office.sourceDate && ' · ' + office.sourceDate}
                  <br />
                  {office.checked}
                </p>
              )}
              <CorrectionLink title={office.name} anchor={office.id} />
            </article>
          ))}
        </div>
      </Section>
    </main>
  );
}
