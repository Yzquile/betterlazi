import { Link } from 'react-router';
import locations from '../data/lazi-facility-locations.json';
import downloadUrl from '../data/lazi-facility-locations.json?url';

export default function FacilityLocations({
  selectedId,
}: {
  selectedId: string;
}) {
  return (
    <section id="establishments" className="mt-8 border-t border-ed-rule pt-6">
      <h2 className="font-display text-2xl font-semibold">
        Essential establishments
      </h2>
      <p className="mt-2 text-sm text-ed-ink-2">
        Select a numbered marker or an address below for directions. Map
        positions are approximate OpenStreetMap reference points; confirm the
        facility entrance when travelling.
      </p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {locations.locations.map((place, index) => (
          <article
            id={place.id}
            key={place.id}
            className={`scroll-mt-52 border p-4 ${selectedId === place.id ? 'border-ed-navy bg-ed-navy-tint' : 'border-ed-rule'}`}
          >
            <h3 className="font-semibold">
              {index + 1}. {place.name}
            </h3>
            <p className="mt-1">{place.address}</p>
            <div className="mt-3 flex flex-wrap gap-4 text-sm text-ed-navy underline">
              <a href={place.directions}>Get directions</a>
              <Link to={place.guide}>Contacts and details</Link>
              <a href={place.osmUrl}>Location source</a>
            </div>
          </article>
        ))}
      </div>
      <p className="mt-4 text-sm text-ed-ink-2">
        Location data ©{' '}
        <a className="underline" href="https://www.openstreetmap.org/copyright">
          OpenStreetMap contributors
        </a>
        ,{' '}
        <a
          className="underline"
          href="https://opendatacommons.org/licenses/odbl/1-0/"
        >
          ODbL 1.0
        </a>
        .{' '}
        <a
          className="underline"
          href={downloadUrl}
          download="lazi-facility-locations.json"
        >
          Download location data and source notes
        </a>
        .
      </p>
    </section>
  );
}
