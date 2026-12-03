import Link from "next/link";
import Article, { articleMetadata } from "@/components/Article";
import Cmd from "@/components/Cmd";
import Explain from "@/components/Explain";
import GitFlow from "@/components/GitFlow";

const slug = "how-git-works";
export const metadata = articleMetadata(slug);

export default function Page() {
  return (
    <Article
      slug={slug}
      lede="Most Git confusion comes from one missing picture: where your change is right now. Learn the three places a change lives, what a commit, a branch and HEAD really are, and every command starts to make sense."
    >
      <h2 style={{ marginTop: 0 }}>Git and GitHub are not the same thing</h2>
      <ul>
        <li><strong>Git</strong> is a program on your computer. It records snapshots of a project&apos;s files over time, so you can see what changed, who changed it, and go back. It works with no internet at all.</li>
        <li><strong>GitHub</strong> is a website that stores copies of Git projects and adds team features, like pull requests and code review. GitLab, Bitbucket and Azure Repos do the same job.</li>
      </ul>
      <p>One sentence for an interview: Git is the tool, GitHub is a place to host and share what Git records.</p>

      <h2>A few words first</h2>
      <ul>
        <li><strong>Repository (repo):</strong> a project folder that Git tracks, plus its history. Git keeps that history in a hidden folder called <code>.git</code>.</li>
        <li><strong>Terminal:</strong> the window where you type commands. On Windows, use Git Bash.</li>
        <li><strong>Snapshot:</strong> a saved copy of how every file looked at one moment.</li>
      </ul>

      <h2>The three places a change lives</h2>
      <GitFlow />
      <p>
        Every change starts in <strong>your files</strong>. <code>git add</code> copies it to the{" "}
        <strong>staging area</strong>, a waiting area for your next commit.{" "}
        <code>git commit</code> saves everything in the staging area into the{" "}
        <strong>history</strong>. Why the middle step? So you choose what goes in. Changed five
        files but only two are the bug fix? Stage those two, commit, then commit the rest
        separately. Small, focused commits are easy to review and easy to undo.
      </p>
      <p>Watch a change travel. Start a project in an empty folder:</p>
      <Explain
        lines={["git init", "Initialized empty Git repository in ~/shop-app/.git/"]}
        parts={[
          { code: "git", kind: "tool", says: "The Git program. Every Git command starts with it." },
          { code: "init", kind: "act", says: "Short for initialise: turn this folder into a repo by creating the hidden .git folder. Your files are not touched." },
          { code: "Initialized…", kind: "other", says: "The output: where Git made its .git folder." },
        ]}
        say="Git, start tracking this folder."
      />
      <p>Create a file called <code>README.md</code> with one line in it, then ask Git what it sees:</p>
      <Explain
        lines={["git status"]}
        parts={[
          { code: "git", kind: "tool", says: "The Git program." },
          { code: "status", kind: "act", says: "Show which branch you are on and where each changed file is. Read only: it changes nothing." },
        ]}
        say="Git, where is everything right now?"
      />
      <Cmd lines={[
        "On branch main",
        "",
        "No commits yet",
        "",
        "Untracked files:",
        "\tREADME.md",
      ]} />
      <p><strong>Untracked</strong> means the file is in your folder, but Git has never been told about it. It is in the top box only. Stage it:</p>
      <Explain
        lines={["git add README.md"]}
        parts={[
          { code: "git", kind: "tool", says: "The Git program." },
          { code: "add", kind: "act", says: "Copy the file as it is right now into the staging area (top box to middle box)." },
          { code: "README.md", kind: "val", says: "Which file. git add . (with a dot) would mean every changed file in this folder." },
        ]}
        say="Git, put README.md in my next commit."
      />
      <p>Now <code>git status</code> lists it under <code>Changes to be committed: new file: README.md</code>. It is in the middle box. Save it:</p>
      <Explain
        lines={[
          'git commit -m "docs: add README"',
          "[main (root-commit) a753911] docs: add README",
          " 1 file changed, 1 insertion(+)",
        ]}
        parts={[
          { code: "git", kind: "tool", says: "The Git program." },
          { code: "commit", kind: "act", says: "Save everything in the staging area as a new snapshot in the history (middle box to bottom box)." },
          { code: "-m", kind: "flag", says: "Short for --message: a short note saying what this commit does." },
          { code: '"docs: add README"', kind: "val", says: "Your message, in quotes so it stays one piece." },
          { code: "[main (root-commit) a753911]", kind: "other", says: "The output: the branch (main), root-commit (the first commit, with nothing before it) and the new commit's ID." },
        ]}
        say="Git, save what I staged, with the note: add README."
      />

      <h2>A commit is a snapshot with an ID</h2>
      <Explain
        lines={["git log --oneline", "a753911 docs: add README"]}
        parts={[
          { code: "git", kind: "tool", says: "The Git program." },
          { code: "log", kind: "act", says: "List the commits in the history, newest first. Read only." },
          { code: "--oneline", kind: "flag", says: "One line per commit: its short ID, then its message." },
        ]}
        say="Git, list my commits, one line each."
      />
      <p>
        <code>a753911</code> is the start of the commit&apos;s <strong>hash</strong>, a 40-character
        ID that Git calculates from the commit&apos;s content: the files, the author, the time,
        the message and the commit before it (its <strong>parent</strong>). Three things follow:
      </p>
      <ul>
        <li><strong>Commits never change.</strong> Change anything and you get a new hash, so &ldquo;editing&rdquo; a commit really makes a new one. That is why rewriting commits other people already have causes trouble.</li>
        <li><strong>Your IDs will be different from mine,</strong> because your name and time are different.</li>
        <li><strong>Same content, same hash, on any computer.</strong> The text <code># Shop App</code> stored as a file always gets the ID <code>b5b09d8e…</code>, on your laptop and on mine.</li>
      </ul>

      <h2>A branch is just a label</h2>
      <p>A branch is not a copy of your files. It is a tiny label that points at one commit. Make one:</p>
      <Explain
        lines={["git branch feature/login"]}
        parts={[
          { code: "git", kind: "tool", says: "The Git program." },
          { code: "branch", kind: "act", says: "Create a new branch label, pointing at the commit you are on. It does not move you." },
          { code: "feature/login", kind: "val", says: "The name. The / is just part of the name; teams use it to group branches." },
        ]}
        say="Git, put a new label called feature/login on this commit."
      />
      <p>Inside <code>.git</code>, that branch is a file holding one commit ID, nothing more. That is why making a branch is instant, even in a huge project:</p>
      <Explain
        lines={["cat .git/refs/heads/feature/login", "a753911865f39386792707fb6897737bb6bafa5c"]}
        parts={[
          { code: "cat", kind: "tool", says: "Not Git: a terminal command that prints a file's contents. Read only." },
          { code: ".git/refs/heads/feature/login", kind: "val", says: "The file Git keeps for this branch, inside the hidden .git folder. Look, but never edit files in .git by hand." },
          { code: "a753911…", kind: "other", says: "The output: the full ID of the commit the branch points at. The same commit as main, because you just made it here." },
        ]}
        say="Show me what is inside the feature/login branch file."
      />
      <p>When you commit on a branch, its label moves forward to the new commit. The other branches stay where they were.</p>

      <h2>HEAD means &ldquo;you are here&rdquo;</h2>
      <p>Git also needs to know which branch you are working on. That is <strong>HEAD</strong>, another tiny file:</p>
      <Explain
        lines={["cat .git/HEAD", "ref: refs/heads/main"]}
        parts={[
          { code: "cat", kind: "tool", says: "Print a file's contents. Read only." },
          { code: ".git/HEAD", kind: "val", says: "The file where Git writes which branch you are on." },
          { code: "ref: refs/heads/main", kind: "other", says: "The output: HEAD points at the branch main (ref is short for reference, a pointer)." },
        ]}
        say="Show me which branch HEAD points at."
      />
      <p>Move to the other branch:</p>
      <Explain
        lines={["git switch feature/login", "Switched to branch 'feature/login'"]}
        parts={[
          { code: "git", kind: "tool", says: "The Git program." },
          { code: "switch", kind: "act", says: "Move to another branch. Git updates your files to match that branch's commit, and HEAD now names it." },
          { code: "feature/login", kind: "val", says: "Which branch." },
        ]}
        say="Git, move me onto feature/login."
      />
      <p>Make a commit there (create a file, <code>git add</code> it, <code>git commit</code> it, as above), then look at both branches together:</p>
      <Explain
        lines={[
          "git log --oneline --all --graph",
          "* 65a0170 (HEAD -> feature/login) feat: add cart page",
          "* a753911 (main) docs: add README",
        ]}
        parts={[
          { code: "git log --oneline", kind: "act", says: "List commits, one line each. Read only." },
          { code: "--all", kind: "flag", says: "Show commits from every branch, not just the one you are on." },
          { code: "--graph", kind: "flag", says: "Draw the lines between commits on the left, with * for each commit." },
          { code: "(HEAD -> feature/login)", kind: "other", says: "You are on feature/login, and its label is on the newest commit. main's label stayed one commit behind." },
        ]}
        say="Git, draw every branch's commits, one line each."
      />
      <p>
        If HEAD ever points at a commit instead of a branch, Git calls it a detached HEAD. That
        has its own guide: <Link href="/learn/git-head-detached">Fix &ldquo;HEAD detached at&rdquo;</Link>.
      </p>

      <h2>The fourth place: the remote</h2>
      <p>
        A <strong>remote</strong> is a copy of your repo on another computer, usually GitHub.
        Your repo keeps a short nickname for it, almost always <code>origin</code>:
      </p>
      <Explain
        lines={[
          "git remote -v",
          "origin\thttps://github.com/you/shop-app.git (fetch)",
          "origin\thttps://github.com/you/shop-app.git (push)",
        ]}
        parts={[
          { code: "git", kind: "tool", says: "The Git program." },
          { code: "remote", kind: "what", says: "Your saved links to copies of this repo on other computers." },
          { code: "-v", kind: "flag", says: "Short for --verbose: also show each address. Read only." },
          { code: "origin", kind: "other", says: "The nickname. It is only the usual name, not a special word. fetch is where you download from, push is where you upload to." },
        ]}
        say="Git, list my remotes and their addresses."
      />
      <p>Three commands connect your history with the remote:</p>
      <div className="tbl"><table>
        <thead><tr><th>Command</th><th>What it does</th></tr></thead>
        <tbody>
          <tr><td><code>git push</code></td><td>Upload your new commits to the remote.</td></tr>
          <tr><td><code>git fetch</code></td><td>Download the remote&apos;s new commits, without changing your files.</td></tr>
          <tr><td><code>git pull</code></td><td>Fetch, then combine those commits with your current branch (by merging, or by rebasing with <code>git pull --rebase</code>).</td></tr>
        </tbody>
      </table></div>
      <p>
        <code>origin/main</code> is your computer&apos;s memory of where <code>main</code> was on
        GitHub the last time you fetched. It can be out of date, which is exactly what the{" "}
        <Link href="/learn/git-push-rejected-fetch-first">fetch first error</Link> is about.
      </p>

      <h2>Put it together</h2>
      <div className="tbl"><table>
        <thead><tr><th>You want to</th><th>Where the change moves</th><th>Command</th></tr></thead>
        <tbody>
          <tr><td>See where everything is</td><td>Nothing moves</td><td><code>git status</code></td></tr>
          <tr><td>Choose what goes in the next commit</td><td>Your files to staging</td><td><code>git add</code></td></tr>
          <tr><td>Save a snapshot</td><td>Staging to history</td><td><code>git commit</code></td></tr>
          <tr><td>Compare your files with staging</td><td>Nothing moves</td><td><code>git diff</code></td></tr>
          <tr><td>Compare staging with the last commit</td><td>Nothing moves</td><td><code>git diff --staged</code></td></tr>
          <tr><td>Share your commits</td><td>History to the remote</td><td><code>git push</code></td></tr>
        </tbody>
      </table></div>
      <p>
        When something goes wrong, the error message usually tells you which place the problem
        is in. <Link href="/learn/git-errors">Git error messages and how to fix them</Link> has
        the common ones, and{" "}
        <Link href="/learn/git-reset-vs-revert-vs-restore">git revert vs reset vs restore</Link>{" "}
        covers undoing a change in each place.
      </p>
      <p>
        Ready to try it with your own hands? The{" "}
        <Link href="/learn/git-practice-drill">free Git practice drill</Link> walks you through
        all three places with a real practice repo and a checker that prints PASS or FAIL.
      </p>
      <p className="note">
        Every output on this page was copied from Git 2.43.0 in a test repository on 2 December
        2026. Official reference: <a href="https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F">What is Git?</a> in the Pro Git book on git-scm.com.
      </p>
    </Article>
  );
}
