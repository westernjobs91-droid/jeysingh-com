// Diagram: the three places a change lives in Git, and which command moves it
// or compares it. Vertical so it stays readable on a phone.
export default function GitFlow() {
  const box = (y: number, title: string, sub: string, color: string) => (
    <g>
      <rect x="20" y={y} width="320" height="64" rx="12" fill="var(--bg2)" stroke={color} strokeWidth="2" />
      <text x="180" y={y + 27} textAnchor="middle" fill="var(--text)" fontSize="17" fontWeight="700" fontFamily="var(--sans)">{title}</text>
      <text x="180" y={y + 48} textAnchor="middle" fill="var(--muted)" fontSize="13" fontFamily="var(--sans)">{sub}</text>
    </g>
  );
  const arrow = (y: number, cmd: string, diff: string) => (
    <g>
      <line x1="180" y1={y} x2="180" y2={y + 40} stroke="var(--purple)" strokeWidth="2" markerEnd="url(#gf-arrow)" />
      <text x="168" y={y + 25} textAnchor="end" fill="var(--purple)" fontSize="14" fontFamily="var(--mono)">{cmd}</text>
      <text x="194" y={y + 25} textAnchor="start" fill="var(--blue)" fontSize="12.5" fontFamily="var(--mono)">{diff}</text>
    </g>
  );
  return (
    <figure className="diagram">
      <svg viewBox="0 0 360 300" role="img" aria-labelledby="gf-title gf-desc">
        <title id="gf-title">Where a change lives in Git</title>
        <desc id="gf-desc">
          Your files, then git add copies a change to the staging area, then git commit saves the staging area into history.
          git diff compares your files with the staging area. git diff --staged compares the staging area with the last commit.
        </desc>
        <defs>
          <marker id="gf-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="var(--purple)" />
          </marker>
        </defs>
        {box(8, "Your files", "the working tree: what you see and edit", "var(--border2)")}
        {arrow(76, "git add", "git diff")}
        {box(120, "Staging area", "what goes into the next commit", "var(--blue)")}
        {arrow(188, "git commit", "git diff --staged")}
        {box(234, "History", "saved commits, each with an ID", "var(--green)")}
      </svg>
      <figcaption>
        A change moves down with <code>git add</code>, then <code>git commit</code>.{" "}
        <code>git diff</code> compares the top two boxes. <code>git diff --staged</code> compares the bottom two.
      </figcaption>
    </figure>
  );
}
