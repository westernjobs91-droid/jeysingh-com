// Diagram: what to do when a VM will not create. Read the error code, then follow
// the SkuNotAvailable path (the size) or the QuotaExceeded path (your vCPU limit).
// Vertical so it stays readable on a phone.
export default function VmErrorFlow() {
  const box = (x: number, y: number, w: number, title: string, sub: string, color: string, mono = false) => (
    <g>
      <rect x={x} y={y} width={w} height="58" rx="11" fill="var(--bg2)" stroke={color} strokeWidth="2" />
      <text x={x + w / 2} y={y + 25} textAnchor="middle" fill="var(--text)" fontSize={mono ? 13.5 : 14.5} fontWeight="700"
        fontFamily={mono ? "var(--mono)" : "var(--sans)"}>{title}</text>
      <text x={x + w / 2} y={y + 44} textAnchor="middle" fill="var(--muted)" fontSize="11.5" fontFamily="var(--sans)">{sub}</text>
    </g>
  );
  const down = (x1: number, y1: number, x2: number, y2: number, color: string) => (
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="2" markerEnd="url(#vf-arrow)" />
  );
  return (
    <figure className="diagram">
      <svg viewBox="0 0 360 430" role="img" aria-labelledby="vf-title vf-desc">
        <title id="vf-title">What to do when an Azure VM will not create</title>
        <desc id="vf-desc">
          Read the error code. SkuNotAvailable means the size is not offered to you in that region: run az vm list-skus and
          change the size or region. QuotaExceeded means your vCPU limit is too low: run az vm list-usage, then pick a smaller
          size, delete VMs you do not need, or request more quota. Either way, test with az vm create --validate before you build.
        </desc>
        <defs>
          <marker id="vf-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="var(--muted)" />
          </marker>
        </defs>
        {box(70, 6, 220, "az vm create fails", "read the code in the error", "var(--purple)", true)}
        {down(140, 66, 95, 96, "var(--muted)")}
        {down(220, 66, 265, 96, "var(--muted)")}

        {box(10, 100, 170, "SkuNotAvailable", "size not offered here", "var(--blue)", true)}
        {box(186, 100, 164, "QuotaExceeded", "vCPU limit too low", "var(--orange)", true)}
        {down(95, 160, 95, 190, "var(--muted)")}
        {down(268, 160, 268, 190, "var(--muted)")}

        {box(10, 194, 170, "az vm list-skus", "which sizes can I use?", "var(--blue)", true)}
        {box(186, 194, 164, "az vm list-usage", "how many vCPUs are left?", "var(--orange)", true)}
        {down(95, 254, 95, 284, "var(--muted)")}
        {down(268, 254, 268, 284, "var(--muted)")}

        {box(10, 288, 170, "Other size or region", "one with no restriction", "var(--blue)")}
        {box(186, 288, 164, "Smaller, delete or ask", "free up or request vCPUs", "var(--orange)")}
        {down(95, 348, 150, 368, "var(--muted)")}
        {down(268, 348, 210, 368, "var(--muted)")}

        {box(70, 370, 220, "--validate first", "Azure checks it, creates nothing", "var(--green)", true)}
      </svg>
      <figcaption>
        Read the code first. The two errors have different fixes, and both can be tested for free before you build.
      </figcaption>
    </figure>
  );
}
