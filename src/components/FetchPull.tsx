// Diagram: git fetch only updates origin/main; git pull does fetch and then
// merges or rebases into your branch and files. Vertical so it fits a phone.
export default function FetchPull() {
  const box = (y: number, title: string, sub: string, color: string) => (
    <g>
      <rect x="10" y={y} width="290" height="64" rx="12" fill="var(--bg2)" stroke={color} strokeWidth="2" />
      <text x="155" y={y + 27} textAnchor="middle" fill="var(--text)" fontSize="17" fontWeight="700" fontFamily="var(--sans)">{title}</text>
      <text x="155" y={y + 48} textAnchor="middle" fill="var(--muted)" fontSize="13" fontFamily="var(--sans)">{sub}</text>
    </g>
  );
  const arrow = (y: number, cmd: string, note: string) => (
    <g>
      <line x1="155" y1={y} x2="155" y2={y + 40} stroke="var(--purple)" strokeWidth="2" markerEnd="url(#fp-arrow)" />
      <text x="143" y={y + 25} textAnchor="end" fill="var(--purple)" fontSize="14" fontFamily="var(--mono)">{cmd}</text>
      <text x="167" y={y + 25} textAnchor="start" fill="var(--blue)" fontSize="12.5" fontFamily="var(--sans)">{note}</text>
    </g>
  );
  return (
    <figure className="diagram">
      <svg viewBox="0 0 360 300" role="img" aria-labelledby="fp-title fp-desc">
        <title id="fp-title">git fetch vs git pull</title>
        <desc id="fp-desc">
          GitHub, then git fetch downloads new commits into origin/main on your computer and changes nothing else.
          Then git merge or git rebase brings them into your main branch and your files.
          git pull runs both steps in one go.
        </desc>
        <defs>
          <marker id="fp-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="var(--purple)" />
          </marker>
        </defs>
        {box(8, "GitHub (origin)", "the shared copy your team pushes to", "var(--border2)")}
        {arrow(76, "git fetch", "download only")}
        {box(120, "origin/main", "your computer's copy of GitHub's main", "var(--blue)")}
        {arrow(188, "merge or rebase", "")}
        {box(234, "main + your files", "your branch and the files you edit", "var(--green)")}
        <path d="M312,40 H326 V266 H312" fill="none" stroke="var(--orange)" strokeWidth="2" />
        <text x="346" y="153" textAnchor="middle" fill="var(--text)" fontSize="15" fontWeight="700" fontFamily="var(--mono)" transform="rotate(-90 346 153)">git pull = both</text>
      </svg>
      <figcaption>
        <code>git fetch</code> only updates <code>origin/main</code>.{" "}
        <code>git pull</code> fetches, then changes your branch and files too.
      </figcaption>
    </figure>
  );
}
