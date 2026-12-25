import type { ExtraProps } from 'react-markdown';

type TableElement = NonNullable<ExtraProps['node']>;
type Count = { label: string; residents: number };

function elements(parent: TableElement, tag: string) {
  return parent.children.filter(
    (child): child is TableElement =>
      child.type === 'element' && child.tagName === tag
  );
}

function cells(row: TableElement, tag: string) {
  return elements(row, tag).map(cell =>
    cell.children
      .map(child => (child.type === 'text' ? child.value : ''))
      .join('')
      .trim()
  );
}

const format = (value: number) => value.toLocaleString('en-PH');

function CensusTrend({ counts }: { counts: Count[] }) {
  const first = Number(counts[0].label);
  const last = Number(counts[counts.length - 1].label);
  const low =
    Math.floor(Math.min(...counts.map(row => row.residents)) / 1000) * 1000;
  const high = Math.max(
    low + 1000,
    Math.ceil(Math.max(...counts.map(row => row.residents)) / 1000) * 1000
  );
  const y = (value: number) => 142 - ((value - low) / (high - low)) * 116;
  const points = counts.map(({ label, residents }) => ({
    year: label,
    x: 64 + ((Number(label) - first) / (last - first)) * 290,
    y: y(residents),
  }));
  return (
    <svg
      viewBox="0 0 388 170"
      role="img"
      aria-label="Lazi population by census year. Exact counts follow."
      className="my-5 block w-full max-w-xl text-ed-navy"
    >
      {[low, (low + high) / 2, high].map(value => (
        <g key={value}>
          <line
            x1="58"
            x2="362"
            y1={y(value)}
            y2={y(value)}
            className="stroke-ed-rule"
          />
          <text
            x="52"
            y={y(value) + 4}
            textAnchor="end"
            className="fill-ed-ink-2 text-xs"
          >
            {format(value)}
          </text>
        </g>
      ))}
      <polyline
        points={points.map(point => `${point.x},${point.y}`).join(' ')}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
      />
      {points.map(point => (
        <g key={point.year}>
          <circle cx={point.x} cy={point.y} r="4" fill="currentColor" />
          <text
            x={point.x}
            y="162"
            textAnchor="middle"
            className="fill-ed-ink text-xs"
          >
            {point.year}
          </text>
        </g>
      ))}
    </svg>
  );
}

export default function PopulationChart({ node }: ExtraProps) {
  if (!node) return null;
  const head = elements(node, 'thead')[0];
  const body = elements(node, 'tbody')[0];
  const heading = head && elements(head, 'tr')[0];
  if (!heading || !body) return null;
  const headers = cells(heading, 'th').join('|');
  if (
    headers !== 'Census year|Residents' &&
    headers !== 'Barangay|PSGC|Residents'
  )
    return null;

  // Read the same table residents can browse below each chart.
  const counts = elements(body, 'tr').map(row => {
    const values = cells(row, 'td');
    return {
      label: values[0],
      residents: Number(values[values.length - 1].replaceAll(',', '')),
    };
  });
  if (!counts.length || counts.some(row => !Number.isFinite(row.residents)))
    return null;
  if (headers.startsWith('Census year')) {
    counts.sort((a, b) => Number(a.label) - Number(b.label));
    return counts.length > 1 ? <CensusTrend counts={counts} /> : null;
  }

  counts.sort((a, b) => b.residents - a.residents);
  const maximum = counts[0].residents;
  return (
    <figure
      className="my-6"
      aria-label="Barangay populations, largest to smallest"
    >
      {counts.map(({ label, residents }) => (
        <div
          key={label}
          className="grid grid-cols-[minmax(6.5rem,9rem)_1fr_3rem] items-center gap-2 py-1 text-sm"
        >
          <span>{label}</span>
          <span
            aria-hidden="true"
            className="h-2 bg-ed-navy"
            style={{ width: `${(residents / maximum) * 100}%` }}
          />
          <span className="text-right tabular-nums">{format(residents)}</span>
        </div>
      ))}
    </figure>
  );
}
