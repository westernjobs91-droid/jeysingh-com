import Link from "next/link";
import Article, { articleMetadata } from "@/components/Article";
import ErrorGuides from "@/components/ErrorGuides";
import Cmd from "@/components/Cmd";
import Explain from "@/components/Explain";
import FolderSearch from "@/components/FolderSearch";

const slug = "git-not-a-git-repository";
export const metadata = articleMetadata(slug);

export default function Page() {
  return (
    <Article
      slug={slug}
      lede="Git is fine and your work is fine. Your terminal is standing in the wrong folder. Three commands find the right one: pwd, ls -a and cd."
    >
      <h2 style={{ marginTop: 0 }}>The message</h2>
      <p>You type <code>git status</code>, or any other Git command, and get this:</p>
      <Cmd lines={["fatal: not a git repository (or any of the parent directories): .git"]} />
      <p>It is the error beginners see most. The fix takes about a minute.</p>

      <h2>A few words first</h2>
      <ul>
        <li><strong>Folder (directory):</strong> the same thing. Terminals say directory; this page says folder.</li>
        <li><strong>Current folder:</strong> the terminal always stands in one folder. Every command works on that folder.</li>
        <li><strong>Path:</strong> the address of a folder, like <code>/Users/jey/git-lab/shop-app</code>. Each <code>/</code> goes one folder deeper.</li>
        <li><strong>Parent folder:</strong> the folder one level up. The parent of <code>shop-app</code> is <code>git-lab</code>.</li>
        <li><strong>Repository (repo):</strong> a project folder that Git tracks. What makes it a repo is a hidden folder called <code>.git</code> inside it. That folder holds every commit.</li>
      </ul>

      <h2>What Git is telling you</h2>
      <p>
        When you run a Git command, Git looks for <code>.git</code> in your current folder. If it is not
        there, Git tries the parent, then the parent&apos;s parent, all the way to the top of the disk.
        &ldquo;Or any of the parent directories&rdquo; means it climbed all the way up and found nothing.
      </p>
      <FolderSearch />
      <p>
        So Git works anywhere <em>inside</em> your repo, even three folders deep. It fails when you are
        beside the repo, above it, or somewhere else entirely.
      </p>

      <h2>Guess first</h2>
      <p>
        In the picture, you are in <code>src</code>, inside <code>shop-app</code>. Will{" "}
        <code>git status</code> work? Decide, then open the answer.
      </p>
      <details className="answer">
        <summary>Show the answer</summary>
        <p>Yes. Git does not find <code>.git</code> in <code>src</code>, climbs one folder to <code>shop-app</code>, finds it there, and works:</p>
        <Cmd lines={[
          "On branch main",
          "nothing to commit, working tree clean",
        ]} />
        <p>
          Now picture yourself in <code>git-lab</code>. Git climbs <em>up</em> from there, never down
          into <code>shop-app</code>, so you get the error.
        </p>
      </details>

      <h2>Step 1: see where you are (changes nothing)</h2>
      <p>Open your terminal (on a Mac, Terminal; on Windows, Git Bash) and type:</p>
      <Explain
        lines={["pwd", "/Users/jey/git-lab"]}
        parts={[
          { code: "pwd", kind: "tool", says: "Short for print working directory. The terminal prints the folder you are standing in. Read only." },
          { code: "/Users/jey/git-lab", kind: "other", says: "The output. Yours shows your own name. On Windows in Git Bash it looks like /c/Users/jey/git-lab." },
        ]}
        say="Terminal, which folder am I in right now?"
      />

      <h2>Step 2: look for the repo (changes nothing)</h2>
      <Explain
        lines={["ls -a", ".  ..  shop-app"]}
        parts={[
          { code: "ls", kind: "tool", says: "Short for list. Shows what is in the current folder. Read only." },
          { code: "-a", kind: "flag", says: "Short for --all. Also show hidden items, whose names start with a dot, like .git." },
          { code: ".", kind: "other", says: "In the output, a single dot means this folder." },
          { code: "..", kind: "other", says: "Two dots mean the parent folder." },
          { code: "shop-app", kind: "other", says: "A folder in here. No .git in this list means this folder is not a repo, but shop-app might be." },
        ]}
        say="Terminal, list everything here, hidden things too."
      />
      <p>Your list may have more lines. What matters: is <code>.git</code> in it? Here it is not. The repo is the <code>shop-app</code> folder below you.</p>

      <h2>Step 3: move into the repo</h2>
      <Explain
        lines={["cd shop-app"]}
        parts={[
          { code: "cd", kind: "tool", says: "Short for change directory: move into another folder. It prints nothing when it works." },
          { code: "shop-app", kind: "val", says: "The folder to move into, inside the one you are in. Press Tab after typing sh and the terminal finishes the name for you, so you cannot misspell it." },
        ]}
        say="Terminal, take me into the shop-app folder."
      />
      <p>Check it worked. You should now see <code>.git</code> in the list, and Git should answer:</p>
      <Cmd lines={[
        "$ ls -a",
        ".  ..  .git  README.md",
        "$ git status",
        "On branch main",
        "nothing to commit, working tree clean",
      ]} />
      <p>Not sure where your repo is at all? <code>cd ~</code> takes you to your home folder (<code>~</code> means home), then <code>ls</code> and <code>cd</code> one folder at a time until you see <code>.git</code>.</p>

      <h2>The four usual ways you end up here</h2>
      <div className="tbl"><table>
        <thead><tr><th>What happened</th><th>Fix</th></tr></thead>
        <tbody>
          <tr><td>You opened a new terminal. It starts in your home folder, not your project.</td><td><code>cd</code> into the project, every time you open a terminal.</td></tr>
          <tr><td>You ran <code>cd ..</code> and left the repo.</td><td><code>cd</code> back in.</td></tr>
          <tr><td>You ran <code>git clone</code> and stayed where you were.</td><td>Clone makes a new folder. <code>cd</code> into it (below).</td></tr>
          <tr><td>You clicked <strong>Download ZIP</strong> on GitHub.</td><td>A ZIP has your files but no <code>.git</code>. Clone instead (below).</td></tr>
        </tbody>
      </table></div>

      <h3>After git clone</h3>
      <p>Clone copies a repo from GitHub into a <em>new</em> folder named after the repo:</p>
      <Explain
        lines={[
          "git clone https://github.com/azureawscert-a11y/git-github-labs.git",
          "Cloning into 'git-github-labs'...",
        ]}
        parts={[
          { code: "git", kind: "tool", says: "The tool." },
          { code: "clone", kind: "act", says: "The action: download a full copy of a repo, with every commit, and set it up on your computer." },
          { code: "https://github.com/...git", kind: "val", says: "Where the repo lives. Copy it from the green Code button on GitHub." },
          { code: "Cloning into 'git-github-labs'...", kind: "other", says: "The output. The name in quotes is the new folder. You are still outside it." },
        ]}
        say="Git, copy the git-github-labs repo from GitHub into a new folder here."
      />
      <p>Then run <code>cd git-github-labs</code>. Now <code>git status</code> works.</p>

      <h3>After Download ZIP</h3>
      <p>
        I downloaded a ZIP of one of my own repos on 29 December 2026 and checked inside: no{" "}
        <code>.git</code> folder. In that folder Git says <code>fatal: not a git repository</code> even
        though all the files are there. Clone the repo instead, as above.
      </p>

      <h2>Check from anywhere (changes nothing)</h2>
      <Explain
        lines={["git rev-parse --show-toplevel", "/Users/jey/git-lab/shop-app"]}
        parts={[
          { code: "git", kind: "tool", says: "The tool." },
          { code: "rev-parse", kind: "act", says: "A helper command that answers questions about the repo. Read only." },
          { code: "--show-toplevel", kind: "flag", says: "The question: which folder is the top of this repo, the one that holds .git?" },
          { code: "/Users/jey/git-lab/shop-app", kind: "other", says: "The answer. Outside a repo you get the same fatal error instead." },
        ]}
        say="Git, which folder is the top of the repo I am in?"
      />

      <h2>Common mistakes</h2>
      <ul>
        <li>
          <strong>Running <code>git init</code> to make the error go away.</strong> It does, but it makes a new,
          empty repo in the wrong folder. If you were in your home folder, Git now sees everything you own.
          Use <code>cd</code> instead. <code>git init</code> is only for a brand new project.
        </li>
        <li>
          <strong>Opening the parent folder in VS Code.</strong> Its terminal starts in the folder you opened.
          Open the project folder itself (File, Open Folder).
        </li>
        <li><strong>Deleting <code>.git</code>.</strong> That folder <em>is</em> the history. Never delete it or edit it by hand.</li>
      </ul>

      <h2>If something goes wrong</h2>
      <div className="tbl"><table>
        <thead><tr><th>You see</th><th>What it means</th></tr></thead>
        <tbody>
          <tr><td><code>cd: no such file or directory: shop-ap</code> (Mac) or <code>bash: cd: shop-ap: No such file or directory</code> (Git Bash)</td><td>A typo, or the folder is somewhere else. Names are case sensitive: <code>Shop-app</code> is not <code>shop-app</code>. Run <code>ls</code> and use Tab.</td></tr>
          <tr><td><code>command not found: git</code> (Mac) or <code>bash: git: command not found</code></td><td>Git is not installed, or the terminal was open while you installed it. Open a new terminal.</td></tr>
          <tr><td>Git works, but shows files you do not recognize</td><td>You may have run <code>git init</code> in the wrong folder. Run <code>git rev-parse --show-toplevel</code> to see which folder is the repo.</td></tr>
        </tbody>
      </table></div>
      <p>
        Once you are in the right folder, practise the daily loop in the{" "}
        <Link href="/learn/git-practice-drill">free Git practice drill</Link>, or read{" "}
        <Link href="/learn/how-git-works">how Git works</Link> to see what lives inside <code>.git</code>.
      </p>
      <ErrorGuides current={slug} />
      <p className="note">
        Every message on this page was copied from Git 2.43.0, bash and zsh in a test folder on 29
        December 2026; paths were changed to <code>/Users/jey</code>. Official reference:{" "}
        <a href="https://git-scm.com/docs/git-clone">git clone</a> and{" "}
        <a href="https://git-scm.com/docs/git-rev-parse">git rev-parse</a> on git-scm.com, and{" "}
        <a href="https://docs.github.com/en/repositories/creating-and-managing-repositories/cloning-a-repository">Cloning a repository</a>{" "}
        on docs.github.com.
      </p>
    </Article>
  );
}
