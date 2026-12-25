import { useEffect, useRef, useState } from 'react';
import {
  Flame,
  Hospital,
  LifeBuoy,
  Pause,
  Play,
  Shield,
  ChevronDown,
} from 'lucide-react';
import { hotlines } from '../../data/hotlines';

const icons = {
  Police: Shield,
  'Fire station': Flame,
  'MDRRMO rescue': LifeBuoy,
  'Medicare hospital': Hospital,
} as const;

type OpenMenu = { label: string; top: number; left: number } | null;

function ContactPill({
  hotline,
  duplicate = false,
  onOpen,
}: {
  hotline: (typeof hotlines)[number];
  duplicate?: boolean;
  onOpen: (event: React.MouseEvent<HTMLButtonElement>, label: string) => void;
}) {
  const Icon = icons[hotline.label as keyof typeof icons] ?? LifeBuoy;
  const first = hotline.numbers[0];
  const hasMore = hotline.numbers.length > 1;

  return (
    <div className="hotline-pill-group" aria-hidden={duplicate || undefined}>
      <a
        href={first.href}
        tabIndex={duplicate ? -1 : undefined}
        className="hotline-pill"
      >
        <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>
          {hotline.label}: {first.number}
        </span>
      </a>
      {hasMore && (
        <button
          type="button"
          tabIndex={duplicate ? -1 : undefined}
          aria-label={`More ${hotline.label} phone numbers`}
          className="hotline-more"
          onClick={event => onOpen(event, hotline.label)}
        >
          <ChevronDown className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

export default function EmergencyStrip() {
  const [paused, setPaused] = useState(false);
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenMenu(null);
    };
    const closeOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('keydown', closeOnEscape);
    document.addEventListener('mousedown', closeOutside);
    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      document.removeEventListener('mousedown', closeOutside);
    };
  }, []);

  const openNumbers = (
    event: React.MouseEvent<HTMLButtonElement>,
    label: string
  ) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setOpenMenu({
      label,
      top: rect.bottom + 6,
      left: Math.min(rect.left, window.innerWidth - 240),
    });
  };

  const openHotline = hotlines.find(
    hotline => hotline.label === openMenu?.label
  );

  return (
    <section
      aria-label="Emergency and public assistance contacts"
      className="hotline-bar"
    >
      <div className="hotline-desktop-row">
        {hotlines.map(hotline => (
          <ContactPill
            key={hotline.label}
            hotline={hotline}
            onOpen={openNumbers}
          />
        ))}
      </div>

      <div className="hotline-mobile-row">
        <div
          className={`hotline-window ${paused ? 'is-paused' : ''}`}
          onPointerDown={() => setPaused(true)}
        >
          <div className="hotline-track">
            {[false, true].map(duplicate => (
              <div key={String(duplicate)} className="hotline-loop-set">
                {hotlines.map(hotline => (
                  <ContactPill
                    key={hotline.label}
                    hotline={hotline}
                    duplicate={duplicate}
                    onOpen={openNumbers}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
        <button
          type="button"
          className="hotline-pause"
          onClick={() => setPaused(current => !current)}
          aria-pressed={paused}
        >
          {paused ? (
            <Play className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Pause className="h-4 w-4" aria-hidden="true" />
          )}
          <span className="sr-only">
            {paused ? 'Resume hotline scrolling' : 'Pause hotline scrolling'}
          </span>
        </button>
      </div>

      {openHotline && openMenu && (
        <div
          ref={menuRef}
          className="hotline-dropdown"
          style={{ top: openMenu.top, left: openMenu.left }}
        >
          {openHotline.numbers.slice(1).map(contact => (
            <a
              key={contact.number}
              href={contact.href}
              className="hotline-dropdown-link"
            >
              {contact.number}
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
