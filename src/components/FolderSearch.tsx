// Diagram: Git looks for a .git folder in the folder you are in, then in each
// folder above it. Found = it works. Reached the top = "not a git repository".
// Vertical so it fits a phone.
export default function FolderSearch() {
  const box = (y: number, title: string, sub: string, color: string) => (
    <g>
      <rect x="92" y={y} width="176" height="46" rx="10" fill="var(--bg2)" stroke={color} strokeWidth="2" />
      <text x="180" y={y + 20} textAnchor="middle" fill="var(--text)" fontSize="15" fontWeight="700" fontFamily="var(--mono)">{title}</text>
      <text x="180" y={y + 37} textAnchor="middle" fill="var(--muted)" fontSize="11.5" fontFamily="var(--sans)">{sub}</text>
    </g>
  );
  return (
    <figure className="diagram">
      <svg viewBox="0 0 360 300" role="img" aria-labelledby="fs-title fs-desc">
        <title id="fs-title">How Git looks for a repository</title>
        <desc id="fs-desc">
          Five folders stacked from the top of the disk down: slash, /Users/jey, git-lab, shop-app which holds the .git folder, and src.
          Run git status in src and Git climbs one folder to shop-app, finds .git, and works.
          Run git status in git-lab and Git climbs all the way to the top without finding .git, so it prints fatal: not a git repository.
        </desc>
        <defs>
          <marker id="fs-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="var(--green)" />
          </marker>
          <marker id="fs-bad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="var(--orange)" />
          </marker>
        </defs>
        {box(6, "/", "the top of the disk", "var(--border2)")}
        {box(64, "/Users/jey", "your home folder (~)", "var(--border2)")}
        {box(122, "git-lab", "a normal folder", "var(--orange)")}
        {box(180, "shop-app", ".git is here: this is the repo", "var(--green)")}
        {box(238, "src", "a folder inside the repo", "var(--green)")}
        <line x1="70" y1="262" x2="70" y2="210" stroke="var(--green)" strokeWidth="2.5" markerEnd="url(#fs-ok)" />
        <text x="44" y="246" textAnchor="middle" fill="var(--green)" fontSize="12.5" fontWeight="700" fontFamily="var(--sans)">from</text>
        <text x="44" y="261" textAnchor="middle" fill="var(--green)" fontSize="12.5" fontWeight="700" fontFamily="var(--sans)">src:</text>
        <text x="44" y="276" textAnchor="middle" fill="var(--green)" fontSize="12.5" fontWeight="700" fontFamily="var(--sans)">works</text>
        <line x1="282" y1="146" x2="282" y2="32" stroke="var(--orange)" strokeWidth="2.5" strokeDasharray="5 4" markerEnd="url(#fs-bad)" />
        <text x="324" y="72" textAnchor="middle" fill="var(--orange)" fontSize="12.5" fontWeight="700" fontFamily="var(--sans)">from</text>
        <text x="324" y="87" textAnchor="middle" fill="var(--orange)" fontSize="12.5" fontWeight="700" fontFamily="var(--sans)">git-lab:</text>
        <text x="324" y="102" textAnchor="middle" fill="var(--orange)" fontSize="12.5" fontWeight="700" fontFamily="var(--sans)">no .git</text>
        <text x="324" y="117" textAnchor="middle" fill="var(--orange)" fontSize="12.5" fontWeight="700" fontFamily="var(--sans)">anywhere</text>
      </svg>
      <figcaption>
        Git checks the folder you are in, then every folder above it. It never looks{" "}
        <em>down</em> into folders below you.
      </figcaption>
    </figure>
  );
}
