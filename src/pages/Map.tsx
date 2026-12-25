import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { Link } from 'react-router';
import boundaries from '../data/lazi-boundaries.json';
import SEO from '../components/SEO';
import Section from '../components/ui/Section';
import FacilityLocations from '../components/FacilityLocations';
import locations from '../data/lazi-facility-locations.json';

type Position = number[];
const features = boundaries.features.map(feature => ({
  ...feature.properties,
  polygons: (feature.geometry.type === 'Polygon'
    ? [feature.geometry.coordinates]
    : feature.geometry.coordinates) as Position[][][],
}));
const coordinates = features.flatMap(feature => feature.polygons.flat(2));
const west = Math.min(...coordinates.map(point => point[0]));
const east = Math.max(...coordinates.map(point => point[0]));
const south = Math.min(...coordinates.map(point => point[1]));
const north = Math.max(...coordinates.map(point => point[1]));
const longitudeScale = Math.cos((((south + north) / 2) * Math.PI) / 180);
const scale = Math.min(
  700 / ((east - west) * longitudeScale),
  440 / (north - south)
);
const project = ([longitude, latitude]: Position) => [
  30 + (longitude - west) * longitudeScale * scale,
  30 + (north - latitude) * scale,
];
const shapes = features.map(feature => ({
  ...feature,
  path: feature.polygons
    .map(polygon =>
      polygon
        .map(
          ring =>
            ring
              .map(
                (point, index) => (index ? 'L' : 'M') + project(point).join(',')
              )
              .join(' ') + 'Z'
        )
        .join(' ')
    )
    .join(' '),
}));

export default function Map() {
  const [params] = useSearchParams();
  const initial = params.get('psgc');
  const [selected, setSelected] = useState(
    shapes.some(shape => shape.psgc === initial) ? initial! : shapes[0].psgc
  );
  const [zoom, setZoom] = useState(1);
  const [facility, setFacility] = useState('');
  const current = shapes.find(shape => shape.psgc === selected)!;
  return (
    <main className="flex-grow">
      <SEO title="Lazi barangay map" />
      <Section>
        <h1 className="font-display text-4xl font-bold">Lazi barangay map</h1>
        <p className="mt-3 text-ed-ink-2">
          Explore the 18 barangays of Lazi, Siquijor. Select an area or choose
          its name below.
        </p>
        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(16rem,1fr)]">
          <div>
            <div className="flex gap-2" aria-label="Map zoom">
              <button
                className="min-h-11 border border-ed-rule px-4"
                onClick={() => setZoom(Math.min(3, zoom + 0.5))}
                disabled={zoom === 3}
              >
                Zoom in
              </button>
              <button
                className="min-h-11 border border-ed-rule px-4"
                onClick={() => setZoom(Math.max(1, zoom - 0.5))}
                disabled={zoom === 1}
              >
                Zoom out
              </button>
              <button
                className="min-h-11 border border-ed-rule px-4"
                onClick={() => setZoom(1)}
              >
                Reset
              </button>
            </div>
            <div className="mt-3 overflow-auto border border-ed-rule bg-ed-paper-2">
              <svg
                viewBox="0 0 760 500"
                style={{ width: zoom * 100 + '%', maxWidth: 'none' }}
                aria-label="Barangay boundaries of Lazi"
                className="block min-w-full"
              >
                <text
                  x="720"
                  y="30"
                  className="fill-ed-ink text-sm"
                  aria-hidden="true"
                >
                  N ↑
                </text>
                {shapes.map((shape, index) => (
                  <path
                    key={shape.psgc}
                    d={shape.path}
                    fillRule="evenodd"
                    fill={
                      selected === shape.psgc
                        ? 'var(--color-ed-navy)'
                        : [
                            'var(--color-ed-paper-3)',
                            'var(--color-ed-navy-tint)',
                            'var(--color-ed-rule-strong)',
                          ][index % 3]
                    }
                    stroke="var(--color-ed-ink)"
                    strokeWidth={selected === shape.psgc ? 2.5 : 1}
                    vectorEffect="non-scaling-stroke"
                    role="button"
                    tabIndex={0}
                    aria-label={shape.name}
                    aria-pressed={selected === shape.psgc}
                    className="cursor-pointer hover:opacity-75"
                    onClick={() => setSelected(shape.psgc)}
                    onKeyDown={event => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        setSelected(shape.psgc);
                      }
                    }}
                  >
                    <title>{shape.name}</title>
                  </path>
                ))}
                {locations.locations.map((place, index) => {
                  const [x, y] = project([place.lon, place.lat]);
                  const [dx, dy] = [
                    [0, -22],
                    [-32, -36],
                    [35, -10],
                    [-25, 32],
                  ][index];
                  return (
                    <a
                      key={place.id}
                      href={'#' + place.id}
                      aria-label={place.name + ', view address and directions'}
                      onClick={() => {
                        setFacility(place.id);
                        if (place.psgc) setSelected(place.psgc);
                      }}
                    >
                      <line
                        x1={x}
                        y1={y}
                        x2={x + dx}
                        y2={y + dy}
                        stroke="var(--color-ed-red)"
                      />
                      <circle cx={x} cy={y} r="2" fill="var(--color-ed-red)" />
                      <circle
                        cx={x + dx}
                        cy={y + dy}
                        r={facility === place.id ? 15 : 13}
                        fill="var(--color-ed-paper)"
                        stroke="var(--color-ed-red)"
                        strokeWidth="2"
                      />
                      <text
                        x={x + dx}
                        y={y + dy + 4}
                        textAnchor="middle"
                        className="fill-ed-red text-xs font-bold"
                        pointerEvents="none"
                      >
                        {index + 1}
                      </text>
                      <title>{place.name}</title>
                    </a>
                  );
                })}
              </svg>
            </div>
            <p className="mt-2 text-sm text-ed-ink-2">
              North is up. Blue marks the selected barangay. Scroll the enlarged
              map to explore.
            </p>
          </div>
          <div>
            <label htmlFor="barangay" className="block font-semibold">
              Choose a barangay
            </label>
            <select
              id="barangay"
              value={selected}
              onChange={event => setSelected(event.target.value)}
              className="mt-2 min-h-11 w-full border border-ed-rule-strong bg-ed-paper px-3"
            >
              {shapes.map(shape => (
                <option key={shape.psgc} value={shape.psgc}>
                  {shape.name}
                </option>
              ))}
            </select>
            <div
              aria-live="polite"
              className="mt-5 border-t border-ed-rule pt-5"
            >
              <h2 className="font-display text-2xl font-semibold">
                {current.name}
              </h2>
              <p className="mt-3 text-3xl tabular-nums">
                {current.population.toLocaleString('en-PH')}
              </p>
              <p className="text-sm text-ed-ink-2">
                Residents · 1 July 2024 census
              </p>
              <p className="mt-3 text-sm">PSGC {current.psgc}</p>
              <Link
                className="mt-4 inline-block text-ed-navy underline"
                to={'/schools?q=' + encodeURIComponent(current.name)}
              >
                Find schools listed in {current.name}
              </Link>
            </div>
            <Link
              className="mt-6 inline-block text-ed-navy underline"
              to="/government/reports-and-statistics/population-and-barangays"
            >
              View population tables and sources
            </Link>
          </div>
        </div>
        <FacilityLocations selectedId={facility} />
        <p className="mt-8 max-w-3xl text-sm text-ed-ink-2">
          Boundaries are simplified reference geometry. For property or
          administrative disputes, consult the responsible government office.{' '}
          Boundary data © NAMRIA and PSA through OCHA COD-AB,{' '}
          <a
            className="underline"
            href="https://creativecommons.org/licenses/by/3.0/igo/"
          >
            CC BY 3.0 IGO
          </a>
          . Geometry processed by{' '}
          <a
            className="underline"
            href="https://github.com/faeldon/philippines-json-maps"
          >
            Philippines JSON Maps
          </a>
          , PSGC 3Q 2026. Extracted 12 December 2026.
        </p>
      </Section>
    </main>
  );
}
