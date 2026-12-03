// Diagram: where the copies of your data live for LRS, ZRS, GRS and GZRS.
// Each dot is one copy. Your region has three availability zones; GRS and GZRS
// add three more copies in the paired region, copied a little later (async).
const rowH = 96;
const top = 44;

type Opt = { name: string; sub: string; zones: number[]; geo: boolean };
const opts: Opt[] = [
  { name: "LRS", sub: "3 copies, 1 datacenter", zones: [3, 0, 0], geo: false },
  { name: "ZRS", sub: "3 copies, 3 zones", zones: [1, 1, 1], geo: false },
  { name: "GRS", sub: "LRS here + 3 copies there", zones: [3, 0, 0], geo: true },
  { name: "GZRS", sub: "ZRS here + 3 copies there", zones: [1, 1, 1], geo: true },
];

function dots(cx: number, cy: number, n: number, color: string) {
  const xs = n === 3 ? [-11, 0, 11] : n === 1 ? [0] : [];
  return xs.map((dx, i) => <circle key={i} cx={cx + dx} cy={cy} r="4.5" fill={color} />);
}

export default function StorageCopies() {
  return (
    <figure className="diagram">
      <svg viewBox={`0 0 360 ${top + rowH * opts.length}`} role="img" aria-labelledby="sc-title sc-desc">
        <title id="sc-title">Where your copies live: LRS, ZRS, GRS and GZRS</title>
        <desc id="sc-desc">
          LRS keeps three copies in one datacenter. ZRS keeps one copy in each of three availability zones.
          GRS is LRS plus three copies in the paired region. GZRS is ZRS plus three copies in the paired region.
          Copies to the paired region are made asynchronously.
        </desc>
        <defs>
          <marker id="sc-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="var(--orange)" />
          </marker>
        </defs>
        <text x="122" y="20" textAnchor="middle" fill="var(--text)" fontSize="13" fontWeight="700" fontFamily="var(--sans)">Your region</text>
        <text x="122" y="35" textAnchor="middle" fill="var(--muted)" fontSize="11" fontFamily="var(--sans)">zone 1 · zone 2 · zone 3</text>
        <text x="308" y="20" textAnchor="middle" fill="var(--text)" fontSize="13" fontWeight="700" fontFamily="var(--sans)">Paired region</text>
        <text x="308" y="35" textAnchor="middle" fill="var(--muted)" fontSize="11" fontFamily="var(--sans)">one datacenter</text>
        {opts.map((o, r) => {
          const y = top + r * rowH;
          return (
            <g key={o.name}>
              <text x="4" y={y + 16} fill="var(--purple)" fontSize="15" fontWeight="700" fontFamily="var(--mono)">{o.name}</text>
              <text x="58" y={y + 16} fill="var(--muted)" fontSize="11.5" fontFamily="var(--sans)">{o.sub}</text>
              {[0, 1, 2].map(z => (
                <g key={z}>
                  <rect x={58 + z * 44} y={y + 28} width="40" height="44" rx="7"
                    fill={o.zones[z] ? "var(--bg2)" : "transparent"}
                    stroke={o.zones[z] ? "var(--blue)" : "var(--border2)"}
                    strokeDasharray={o.zones[z] ? undefined : "3 3"} strokeWidth="1.5" />
                  {dots(58 + z * 44 + 20, y + 50, o.zones[z], "var(--blue)")}
                </g>
              ))}
              {o.geo ? (
                <g>
                  <line x1="196" y1={y + 50} x2="262" y2={y + 50} stroke="var(--orange)" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#sc-arrow)" />
                  <text x="229" y={y + 43} textAnchor="middle" fill="var(--orange)" fontSize="10.5" fontFamily="var(--sans)">later (async)</text>
                  <rect x="268" y={y + 28} width="80" height="44" rx="7" fill="var(--bg2)" stroke="var(--green)" strokeWidth="1.5" />
                  {dots(308, y + 50, 3, "var(--green)")}
                </g>
              ) : (
                <text x="308" y={y + 54} textAnchor="middle" fill="var(--muted)" fontSize="11" fontFamily="var(--sans)">no copy</text>
              )}
            </g>
          );
        })}
      </svg>
      <figcaption>
        Each dot is one copy of your data. A dashed box is a zone with no copy. Add <code>RA-</code>{" "}
        (<code>RA-GRS</code>, <code>RA-GZRS</code>) and you can also read the paired region&apos;s copies at any time.
      </figcaption>
    </figure>
  );
}
