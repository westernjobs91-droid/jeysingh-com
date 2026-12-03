// A terminal block. Each line is [what you type or see, optional comment].
// Lines you type get a prompt and stay bright; what the program prints back is dimmed.
// A Copy button copies only the lines you type, never the output or the prompt.
import CopyButton from "@/components/CopyButton";

type Line = string | [string, string];

// A line counts as typed when it starts (at column 0) with one of these.
const TYPED = /^(git|az|gh|ssh|ssh-add|ssh-keygen|eval|cd|ls|cat|chmod|bash|pwd|mkdir|nano|code|echo|printf|EMAIL=\S+|\.\/\S+)(\s|$)/;
const POWERSHELL = /^(New|Get|Set|Remove|Connect|Update)-Az\w*(\s|$)/;
const STDIN = /^(host|protocol)=\S+$/; // typed into git credential, not printed by it
const NOT_TYPED = /^git (version \d|: )/;

type Kind = "in" | "ps" | "cont" | "stdin" | "out";

function classify(lines: Line[]): Kind[] {
  let cont = false;
  return lines.map(l => {
    const t = typeof l === "string" ? l : l[0];
    let k: Kind = "out";
    if (cont) k = "cont";
    else if (POWERSHELL.test(t)) k = "ps";
    else if (TYPED.test(t) && !NOT_TYPED.test(t)) k = "in";
    else if (STDIN.test(t)) k = "stdin";
    cont = k !== "out" && t.trimEnd().endsWith("\\");
    return k;
  });
}

export default function Cmd({ lines }: { lines: Line[] }) {
  const width = Math.max(...lines.map(l => (typeof l === "string" ? 0 : l[0].length)));
  const kinds = classify(lines);
  const typed = lines
    .filter((_, i) => kinds[i] !== "out")
    .map(l => (typeof l === "string" ? l : l[0]).trimEnd())
    .join("\n");
  return (
    <div className="cmd-wrap">
      <pre className="cmd">
        {lines.map((l, i) => {
          const nl = i < lines.length - 1 ? "\n" : "";
          const cls = `ln ln-${kinds[i]}`;
          if (typeof l === "string") return <span key={i} className={cls}>{l}{nl}</span>;
          return (
            <span key={i} className={cls}>
              {l[0].padEnd(width + 2)}
              <span className="c"># {l[1]}</span>
              {nl}
            </span>
          );
        })}
      </pre>
      {typed && <CopyButton text={typed} />}
    </div>
  );
}
