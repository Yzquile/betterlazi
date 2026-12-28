import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import type { Map as LeafletMap } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import locations from '../../data/lazi-facility-locations.json';
import boundaries from '../../data/lazi-boundaries.json';

export default function EssentialMap() {
  const container = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    let active = true;
    let observer: ResizeObserver | undefined;
    async function initialize() {
      try {
        const L = await import('leaflet');
        if (!active || !container.current) return;
        const map = L.map(container.current, { scrollWheelZoom: false });
        mapRef.current = map;
        L.tileLayer(
          import.meta.env.VITE_MAP_TILE_URL ||
            'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
          {
            maxZoom: 19,
            attribution:
              '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
          }
        )
          .on('tileerror', () => {
            if (active)
              setMessage(
                'Street tiles are unavailable. Facility markers, addresses and directions remain available.'
              );
          })
          .addTo(map);
        const outline = L.geoJSON(boundaries as GeoJSON.GeoJsonObject, {
          style: { color: '#0b4fd9', weight: 1.5, fillOpacity: 0.04 },
          onEachFeature: (feature, layer) => {
            layer.bindTooltip(String(feature.properties.name));
          },
        }).addTo(map);
        map.fitBounds(outline.getBounds(), { padding: [12, 12] });
        locations.locations.forEach((place, index) => {
          const popup = document.createElement('div');
          const title = document.createElement('strong');
          title.textContent = place.name;
          const address = document.createElement('p');
          address.textContent = place.address;
          const directions = document.createElement('a');
          directions.href = place.directions;
          directions.textContent = 'Get directions';
          popup.append(title, address, directions);
          L.marker([place.lat, place.lon], {
            title: place.name,
            alt: place.name,
            icon: L.divIcon({
              html: String(index + 1),
              className: 'essential-map-marker',
              iconSize: [32, 32],
              iconAnchor: [16, 16],
            }),
          })
            .bindPopup(popup)
            .addTo(map);
        });
        observer = new ResizeObserver(() => map.invalidateSize());
        observer.observe(container.current);
      } catch {
        if (active)
          setMessage(
            'The map could not load. Use the facility addresses and directions below.'
          );
      }
    }
    void initialize();
    return () => {
      active = false;
      observer?.disconnect();
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, []);

  return (
    <div>
      <p className="mb-4 text-ed-ink-2">
        Explore Lazi and its barangays. Select a numbered marker for a facility
        address and directions.
      </p>
      <div
        ref={container}
        role="region"
        aria-label="OpenStreetMap of Lazi and essential facilities"
        className="relative z-0 h-[360px] w-full border border-ed-rule sm:h-[440px]"
      />
      {message && (
        <p role="status" className="mt-3 text-sm text-ed-ink-2">
          {message}
        </p>
      )}
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {locations.locations.map((place, index) => (
          <li key={place.id} className="border border-ed-rule p-4">
            <h3 className="font-semibold">
              {index + 1}. {place.name}
            </h3>
            <p className="mt-1 text-sm">{place.address}</p>
            <div className="mt-2 flex flex-wrap gap-4 text-sm text-ed-navy underline">
              <a href={place.directions}>Get directions</a>
              <Link to={place.guide}>Contact details</Link>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-ed-ink-2">
        Positions are approximate.{' '}
        <Link className="text-ed-navy underline" to="/barangays">
          View barangay details and map sources
        </Link>
        . Boundaries © NAMRIA and PSA through OCHA, CC BY 3.0 IGO.
      </p>
    </div>
  );
}
