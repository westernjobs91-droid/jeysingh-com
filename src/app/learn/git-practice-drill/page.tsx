import Link from "next/link";
import Article, { articleMetadata } from "@/components/Article";
import Cmd from "@/components/Cmd";
import Explain from "@/components/Explain";

const slug = "git-practice-drill";
export const metadata = articleMetadata(slug);

const repo = "https://github.com/azureawscert-a11y/git-github-labs";

export default function Page() {
  return (
    <Article
      slug={slug}
      lede="Reading about Git is not the same as doing it. This is a real drill from my labs: a practice repo with a mess in it, a work ticket, and a checker that tells you PASS or FAIL. Free, about 25 minutes, Git only."
    >
      <h2 style={{ marginTop: 0 }}>The ticket</h2>
      <p>
        A cafe manager changed the menu file three times without committing: a new latte
        price, a new iced tea line, and a test line that must never be saved. Your job: turn
        that into <strong>two clean commits</strong>, one per change, and throw the test line
        away. Halfway through, the manager calls back with a different iced tea price.
      </p>
      <p>You will practise the habit every developer uses daily: review your own changes and commit only what you mean to.</p>

      <h2>A few words first</h2>
      <ul>
        <li><strong>Commit:</strong> a saved snapshot of your files, with a message saying what changed.</li>
        <li><strong>Staging area:</strong> the list of changes that will go into your next commit. <code>git add</code> puts changes there.</li>
        <li><strong>Diff:</strong> Git&apos;s view of what changed, line by line. <code>-</code> means removed, <code>+</code> means added.</li>
        <li><strong>Hunk:</strong> one block of changes in a diff. Each one starts with a line beginning <code>@@</code>.</li>
      </ul>

      <h2>1. Get the drills</h2>
      <p>You need Git and a terminal (on Windows, Git Bash). No GitHub account, and no internet after this step.</p>
      <Explain
        lines={[`git clone ${repo}.git`]}
        parts={[
          { code: "git", kind: "tool", says: "The tool." },
          { code: "clone", kind: "act", says: "Copy a repo from the internet to your computer, with its full history." },
          { code: "https://github.com/…/git-github-labs.git", kind: "val", says: "Which repo: my public labs repo. Anyone can clone it without signing in." },
        ]}
        say="Git, copy my labs repo onto this computer."
      />
      <Explain
        lines={[
          "cd git-github-labs/part1/G1-split-the-commit",
          "bash setup.sh",
        ]}
        parts={[
          { code: "cd", kind: "tool", says: "Change directory: move into a folder." },
          { code: "git-github-labs/part1/G1-split-the-commit", kind: "val", says: "The folder for drill G1, inside the repo you just cloned. The / goes one folder deeper each time." },
          { code: "bash", kind: "tool", says: "Run a script file with the bash shell." },
          { code: "setup.sh", kind: "val", says: "The drill's setup script. It builds a fresh practice repo in ~/git-lab/part1/g1-a and prints the cd line to get there." },
        ]}
        say="Go into the G1 drill folder and build me a practice repo."
      />
      <p>Run the <code>cd</code> line it prints, then check that <code>pwd</code> ends in <code>part1/g1-a</code>.</p>

      <h2>2. See the mess</h2>
      <Explain
        lines={["git diff"]}
        parts={[
          { code: "git", kind: "tool", says: "The tool." },
          { code: "diff", kind: "act", says: "Show every change you have not staged yet. Read only. If the screen ends in (END) or :, press q." },
        ]}
        say="Git, show me what I changed."
      />
      <p>Guess first: how many hunks will it show? Then look. This is part of the real output:</p>
      <Cmd lines={[
        "@@ -4,7 +4,7 @@ Corner Cafe menu",
        " Coffee ......... 3.50",
        "-Latte .......... 4.25",
        "+Latte .......... 4.50",
        "...",
        "+DEBUG: are the dots lined up?",
        "...",
        "+Iced tea ....... 3.50",
      ]} />

      <h2>3. Stage one change at a time</h2>
      <Explain
        lines={["git add -p"]}
        parts={[
          { code: "git", kind: "tool", says: "The tool." },
          { code: "add", kind: "act", says: "Put changes into the staging area, ready for the next commit." },
          { code: "-p", kind: "flag", says: "Short for --patch. Instead of the whole file, Git shows you one hunk at a time and asks: Stage this hunk? Type y for yes, n for no, q to quit, ? for help." },
        ]}
        say="Git, walk me through my changes and let me pick which ones go in the next commit."
      />
      <p>Say <code>y</code> to the latte hunk only. Then check what is staged before you commit:</p>
      <Explain
        lines={["git diff --staged"]}
        parts={[
          { code: "git diff", kind: "act", says: "Show changes. Read only." },
          { code: "--staged", kind: "flag", says: "Show what is in the staging area: exactly what the next commit will contain." },
        ]}
        say="Git, show me what my next commit will hold."
      />
      <Explain
        lines={['git commit -m "fix: raise latte price to 4.50"']}
        parts={[
          { code: "git", kind: "tool", says: "The tool." },
          { code: "commit", kind: "act", says: "Save the staged changes as a new snapshot in history." },
          { code: "-m", kind: "flag", says: "Short for --message: the note that says what this commit does." },
          { code: '"fix: raise latte price to 4.50"', kind: "val", says: "Your message. Say what changed, not wip or update. The quotes keep it as one piece." },
        ]}
        say="Git, save what I staged, with the note: raise latte price to 4.50."
      />
      <p>
        Now do the iced tea the same way. When the manager changes the price to 3.75, guess what{" "}
        <code>git diff --staged</code> will show before you run it. The answer is the most
        useful thing in this drill. If you are stuck, the hints are at the bottom of the
        drill&apos;s TICKET.md.
      </p>

      <h2>4. Throw away the test line</h2>
      <p>Run <code>git diff</code>. Only the DEBUG line should be left. Then:</p>
      <Explain
        lines={["git restore menu.txt"]}
        parts={[
          { code: "git", kind: "tool", says: "The tool." },
          { code: "restore", kind: "act", says: "Put the file back to its last staged or committed version. This deletes unstaged changes for good, so look first." },
          { code: "menu.txt", kind: "val", says: "Which file." },
        ]}
        say="Git, throw away my unsaved changes to menu.txt."
      />

      <h2>5. Check your work</h2>
      <p>Go back to the drill folder and run the checker. It looks at the result, not at which commands you typed:</p>
      <Explain
        lines={["bash check.sh"]}
        parts={[
          { code: "bash", kind: "tool", says: "Run a script with the bash shell." },
          { code: "check.sh", kind: "val", says: "The drill's checker. It reads your practice repo and prints PASS or FAIL for each item on the ticket, with a hint for each FAIL. Read only." },
        ]}
        say="Check my drill and tell me what passed."
      />
      <p>Before you start, it fails on purpose:</p>
      <Cmd lines={[
        "  PASS  You are on main.",
        "  FAIL  Exactly two new commits after the starting commit.",
        "        hint: You have 0. Each change from the ticket gets its own commit. …",
        "  FAIL  One commit holds the latte price.",
        "        hint: Stage that hunk alone with git add -p, then commit.",
        "  …",
        "4 check(s) failed. Fix them and run check.sh again.",
      ]} />
      <p>When you have done it right:</p>
      <Cmd lines={[
        "  PASS  You are on main.",
        "  PASS  Exactly two new commits after the starting commit.",
        '  PASS  Commit "fix: raise latte price to 4.50" holds only the latte price.',
        '  PASS  Commit "feat: add iced tea to cold drinks" holds only the iced tea line at 3.75.',
        "  PASS  No commit contains the debug line.",
        "  PASS  Working tree is clean.",
        "",
        "All checks passed. Ticket done.",
      ]} />
      <p>Made a mess? <code>bash reset.sh</code> deletes the practice repo, then <code>bash setup.sh</code> gives you a fresh one.</p>

      <h2>Three more free drills</h2>
      <ul>
        <li><a href={`${repo}/tree/main/part1/G2-teammate-conflict`}>G2: Your teammate pushed first</a>: fetch, a real merge conflict, and fixing it.</li>
        <li><a href={`${repo}/tree/main/part1/G3-clean-up-before-review`}>G3: Clean up before review</a>: turn five messy commits into two clean ones on the latest main.</li>
        <li><a href={`${repo}/tree/main/part1/G4-wrong-branch-urgent-fix`}>G4: Wrong branch, urgent fix</a>: move work off the wrong branch without losing it.</li>
      </ul>
      <p>
        Each one has a second version (<code>bash setup.sh b</code>) to try cold a few days later.
        Hit an error along the way? <Link href="/learn/git-errors">Git error messages and how to fix them</Link>.
      </p>
      <p className="note">
        All output on this page is from running drill G1 with Git 2.43.0 on 2 December 2026.
      </p>
    </Article>
  );
}
