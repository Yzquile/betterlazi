import { Link, useParams } from 'react-router';
import SEO from '../components/SEO';
import Section from '../components/ui/Section';
import { barangays, barangaySource } from '../data/barangays';
import schools from '../data/schools.json';

export default function Barangay() {
  const { psgc } = useParams();
  const item = barangays.find(entry => entry.psgc === psgc);
  if (!item)
    return (
      <main className="flex-grow">
        <Section>
          <h1 className="font-display text-3xl font-bold">
            Barangay not found
          </h1>
          <Link
            className="mt-4 inline-block text-ed-navy underline"
            to="/barangays"
          >
            Back to barangays
          </Link>
        </Section>
      </main>
    );
  const itemSchools = schools.schools.filter(
    school => school.psgc === item.psgc
  );
  return (
    <main className="flex-grow">
      <SEO title={`${item.name} Barangay profile`} />
      <Section>
        <Link className="text-sm text-ed-navy underline" to="/barangays">
          ← All barangays
        </Link>
        <p className="eyebrow mt-8 text-ed-navy">Barangay profile</p>
        <h1 className="mt-2 font-display text-4xl font-bold">{item.name}</h1>
        <p className="mt-3 max-w-2xl">
          Publicly available profile for {item.name}, Lazi, Siquijor. Contact
          persons, schedules and local services are added only after
          primary-source confirmation.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="border border-ed-rule p-5">
            <p className="text-sm text-ed-ink-2">Population (source dataset)</p>
            <p className="font-display text-3xl font-bold">
              {item.population.toLocaleString()}
            </p>
          </div>
          <div className="border border-ed-rule p-5">
            <p className="text-sm text-ed-ink-2">PSGC code</p>
            <p className="font-display text-3xl font-bold">{item.psgc}</p>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            className="border border-ed-navy px-4 py-3 text-ed-navy no-underline"
            to={`/barangays?psgc=${item.psgc}#barangay-map`}
          >
            View boundary on map
          </Link>
          <Link
            className="border border-ed-rule px-4 py-3 text-ed-ink no-underline"
            to={`/schools?q=${encodeURIComponent(item.name)}`}
          >
            Search schools
          </Link>
        </div>
        <section className="mt-10 border-t border-ed-rule pt-6">
          <h2 className="font-display text-2xl font-bold">Published records</h2>
          {itemSchools.length ? (
            <ul className="mt-3 list-disc pl-5">
              {itemSchools.map(school => (
                <li key={school.id}>{school.name}</li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-ed-ink-2">
              No school record is currently matched to this official PSGC. This
              does not mean the barangay has no schools.
            </p>
          )}
        </section>
        <p className="mt-8 text-sm text-ed-ink-2">
          Boundary and population source:{' '}
          <a className="text-ed-navy underline" href={barangaySource}>
            NAMRIA and PSA through OCHA COD-AB
          </a>
          . Verify current figures with PSA before using them for planning or
          official decisions.
        </p>
      </Section>
    </main>
  );
}
