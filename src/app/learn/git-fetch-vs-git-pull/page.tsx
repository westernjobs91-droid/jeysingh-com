import Link from "next/link";
import Article, { articleMetadata } from "@/components/Article";
import Cmd from "@/components/Cmd";
import Explain from "@/components/Explain";
import FetchPull from "@/components/FetchPull";

const slug = "git-fetch-vs-git-pull";
export const metadata = articleMetadata(slug);

export default function Page() {
  return (
    <Article
      slug={slug}
      lede="git fetch downloads your team's new commits and changes nothing you are working on. git pull downloads them and then puts them into your branch and your files. Fetch lets you look first; pull does it all in one go."
    >
      <h2 style={{ marginTop: 0 }}>The short answer</h2>
      <div className="tbl"><table>
        <thead><tr><th></th><th><code>git fetch</code></th><th><code>git pull</code></th></tr></thead>
        <tbody>
          <tr><td>Downloads new commits from GitHub</td><td>Yes</td><td>Yes</td></tr>
          <tr><td>Updates <code>origin/main</code></td><td>Yes</td><td>Yes</td></tr>
          <tr><td>Changes your branch and your files</td><td>No</td><td>Yes</td></tr>
          <tr><td>Can stop with a conflict</td><td>No</td><td>Yes</td></tr>
          <tr><td>Safe to run any time</td><td>Yes</td><td>Mostly, if you have no unsaved changes</td></tr>
        </tbody>
      </table></div>

      <h2>A few words first</h2>
      <ul>
        <li><strong>Commit:</strong> a saved snapshot of your project, with a short ID like <code>b6023e3</code>.</li>
        <li><strong>Remote:</strong> a copy of your repo that lives on another computer, usually GitHub. Its usual nickname is <code>origin</code>.</li>
        <li><strong>origin/main:</strong> your computer&apos;s memory of where <code>main</code> was on GitHub the last time you fetched. It is a <strong>remote-tracking branch</strong>: you can read it, but you do not work on it.</li>
        <li><strong>Merge</strong> and <strong>rebase:</strong> two ways to combine commits. Merge joins the two lines of work; rebase puts your commits on top of theirs in one straight line.</li>
        <li><strong>Fast-forward:</strong> the easy case. You have no new commits of your own, so Git just moves your branch forward to match GitHub.</li>
      </ul>
      <FetchPull />

      <h2>Before you start: be in your repo folder</h2>
      <p>
        Every command below runs inside your project folder, the one with the hidden{" "}
        <code>.git</code> folder. The examples use <code>shop-app</code> in a folder called{" "}
        <code>git-lab</code>. Use your own path.
      </p>
      <Explain
        lines={["cd ~/git-lab/shop-app"]}
        parts={[
          { code: "cd", kind: "tool", says: "Short for change directory: move into another folder." },
          { code: "~", kind: "other", says: "Your home folder. ~/git-lab means the git-lab folder inside it." },
          { code: "/git-lab/shop-app", kind: "val", says: "The folder to move into: your repo." },
        ]}
        say="Terminal, take me into my shop-app repo."
      />
      <p>
        To follow along for real, make a change on GitHub: open <code>README.md</code> on
        github.com, click the pencil icon, add a line, and click <strong>Commit changes</strong>.
        GitHub now has a commit you do not.
      </p>

      <h2>Guess first: does your computer know?</h2>
      <p>GitHub has a new commit. Run this before you fetch anything, and guess what it says.</p>
      <Explain
        lines={["git status"]}
        parts={[
          { code: "git", kind: "tool", says: "The Git program. Every Git command starts with it." },
          { code: "status", kind: "act", says: "Tell me which branch I am on and what has changed. Read only." },
        ]}
        say="Git, where am I and what has changed?"
      />
      <details className="answer">
        <summary>Show the answer</summary>
        <Cmd lines={[
          "On branch main",
          "Your branch is up to date with 'origin/main'.",
          "",
          "nothing to commit, working tree clean",
        ]} />
        <p>
          &ldquo;Up to date&rdquo;, even though it is not. <code>git status</code> never goes
          online. It compares your branch with <code>origin/main</code>, your computer&apos;s
          old memory of GitHub. Only a fetch (or a pull) refreshes that memory.
        </p>
      </details>

      <h2>Step 1: fetch (changes nothing you work on)</h2>
      <Explain
        lines={[
          "git fetch",
          "From github.com:you/shop-app",
          "   eb26dbf..b6023e3  main       -> origin/main",
        ]}
        parts={[
          { code: "git", kind: "tool", says: "The Git program." },
          { code: "fetch", kind: "act", says: "Go to the remote, download any commits I do not have, and update origin/main. Your main branch and your files stay exactly as they were." },
          { code: "From github.com:you/shop-app", kind: "other", says: "The output starts with where it downloaded from: your repo's address." },
          { code: "eb26dbf..b6023e3  main -> origin/main", kind: "other", says: "GitHub's main moved from commit eb26dbf to b6023e3, and your origin/main now knows it. Your IDs will be different. If fetch prints nothing at all, nothing was new." },
        ]}
        say="Git, download what is new on GitHub, but do not touch my work."
      />

      <h2>Step 2: look before you take it (read only)</h2>
      <Explain
        lines={[
          "git status",
          "On branch main",
          "Your branch is behind 'origin/main' by 1 commit, and can be fast-forwarded.",
          "  (use \"git pull\" to update your local branch)",
        ]}
        parts={[
          { code: "git status", kind: "act", says: "The same command as before. Read only." },
          { code: "behind 'origin/main' by 1 commit", kind: "other", says: "Now it knows: GitHub has 1 commit you have not taken yet." },
          { code: "can be fast-forwarded", kind: "other", says: "You have no new commits of your own, so taking theirs will be simple." },
        ]}
        say="Git, now how does my branch compare with GitHub's?"
      />
      <Explain
        lines={["git log --oneline main..origin/main", "b6023e3 Update README.md"]}
        parts={[
          { code: "git", kind: "tool", says: "The Git program." },
          { code: "log", kind: "act", says: "List commits. Read only." },
          { code: "--oneline", kind: "flag", says: "One line per commit: the short ID, then the message." },
          { code: "main..origin/main", kind: "val", says: "Read the two dots as: commits in origin/main that main does not have yet. In other words, what is new on GitHub." },
          { code: "b6023e3 Update README.md", kind: "other", says: "The output: one commit, made on the GitHub website." },
        ]}
        say="Git, list the commits on GitHub that I do not have yet."
      />
      <Explain
        lines={[
          "git diff main origin/main",
          "diff --git a/README.md b/README.md",
          "index aafe824..0ef92e5 100644",
          "--- a/README.md",
          "+++ b/README.md",
          "@@ -1 +1,2 @@",
          " # Shop app",
          "+A small online shop.",
        ]}
        parts={[
          { code: "git", kind: "tool", says: "The Git program." },
          { code: "diff", kind: "act", says: "Show the exact lines that differ between two places. Read only." },
          { code: "main", kind: "val", says: "The first place: your branch." },
          { code: "origin/main", kind: "val", says: "The second place: your copy of GitHub's main." },
          { code: "+A small online shop.", kind: "other", says: "A line starting with + is added on GitHub's side. A line starting with - would be removed. Press q if the output fills the screen and waits." },
        ]}
        say="Git, show me exactly what would change in my files if I took GitHub's work."
      />
      <p>Happy with what you see? Now take it.</p>

      <h2>Step 3: pull (changes your branch and files)</h2>
      <Explain
        lines={[
          "git pull",
          "Updating eb26dbf..b6023e3",
          "Fast-forward",
          " README.md | 1 +",
          " 1 file changed, 1 insertion(+)",
        ]}
        parts={[
          { code: "git", kind: "tool", says: "The Git program." },
          { code: "pull", kind: "act", says: "Fetch again (quick, nothing new), then combine origin/main into the branch you are on. This one changes your files." },
          { code: "Fast-forward", kind: "other", says: "Git just moved main forward to GitHub's commit. No merge commit, no editor." },
          { code: "1 file changed, 1 insertion(+)", kind: "other", says: "What changed in your folder: one line added to README.md." },
        ]}
        say="Git, get GitHub's new commits and put them into my branch."
      />

      <h2>When you have commits too: plain git pull stops</h2>
      <p>
        If you committed on <code>main</code> while someone else pushed, the two sides have{" "}
        <strong>diverged</strong>. On recent versions of Git, a plain <code>git pull</code> refuses
        to guess how to combine them:
      </p>
      <Cmd lines={[
        "hint: You have divergent branches and need to specify how to reconcile them.",
        "hint: You can do so by running one of the following commands sometime before",
        "hint: your next pull:",
        "hint: ",
        "hint:   git config pull.rebase false  # merge",
        "hint:   git config pull.rebase true   # rebase",
        "hint:   git config pull.ff only       # fast-forward only",
        "...",
        "fatal: Need to specify how to reconcile divergent branches.",
      ]} />
      <p>Nothing changed. Tell it how:</p>
      <Explain
        lines={["git pull --rebase", "Successfully rebased and updated refs/heads/main."]}
        parts={[
          { code: "git", kind: "tool", says: "The Git program." },
          { code: "pull", kind: "act", says: "Fetch, then combine." },
          { code: "--rebase", kind: "flag", says: "Combine by rebasing: set your commits aside, take theirs, then replay yours on top. One straight line of history, and no editor opens." },
          { code: "refs/heads/main", kind: "other", says: "Git's full name for your local main branch." },
        ]}
        say="Git, get GitHub's commits and put mine on top of them."
      />
      <Explain
        lines={["git config --global pull.rebase true"]}
        parts={[
          { code: "git", kind: "tool", says: "The Git program." },
          { code: "config", kind: "act", says: "Change a Git setting. It prints nothing when it works." },
          { code: "--global", kind: "flag", says: "For every repo on this computer, not only this one." },
          { code: "pull.rebase", kind: "what", says: "The setting: how git pull combines commits." },
          { code: "true", kind: "val", says: "Always rebase. After this, plain git pull acts like git pull --rebase." },
        ]}
        say="Git, from now on, every pull in every repo should rebase."
      />
      <p>
        If a push was refused because of this, the full walk through is in{" "}
        <Link href="/learn/git-push-rejected-fetch-first">Fix git push rejected (fetch first)</Link>.
      </p>

      <h2>&ldquo;I fetched, but the new branch is not showing&rdquo;</h2>
      <p>A teammate pushed a branch. You fetch, and Git even says so:</p>
      <Cmd lines={[
        "From github.com:you/shop-app",
        " * [new branch]      feature/cart-total -> origin/feature/cart-total",
      ]} />
      <p>Yet <code>git branch</code> shows only <code>* main</code>. That is normal: it lists your own branches only. Ask for all of them:</p>
      <Explain
        lines={[
          "git branch -a",
          "* main",
          "  remotes/origin/feature/cart-total",
          "  remotes/origin/main",
        ]}
        parts={[
          { code: "git", kind: "tool", says: "The Git program." },
          { code: "branch", kind: "act", says: "List branches. With no name after it, it only reads." },
          { code: "-a", kind: "flag", says: "Short for --all: your own branches and the remote-tracking ones. Use -r to see only the remote ones." },
          { code: "remotes/origin/feature/cart-total", kind: "other", says: "The fetched branch. It is there, as a remote-tracking branch, not yet as a branch of your own." },
        ]}
        say="Git, list every branch, mine and GitHub's."
      />
      <Explain
        lines={[
          "git switch feature/cart-total",
          "Switched to a new branch 'feature/cart-total'",
          "branch 'feature/cart-total' set up to track 'origin/feature/cart-total'.",
        ]}
        parts={[
          { code: "git", kind: "tool", says: "The Git program." },
          { code: "switch", kind: "act", says: "Move to a branch. Your files change to match it." },
          { code: "feature/cart-total", kind: "val", says: "The name without origin/. Git finds the remote one and makes your own branch from it." },
          { code: "set up to track", kind: "other", says: "Your new branch is linked to GitHub's, so plain git pull and git push know where to go." },
        ]}
        say="Git, give me my own copy of the cart-total branch and put me on it."
      />
      <p>
        <code>git fetch --all</code> means fetch from every remote you have (for example{" "}
        <code>origin</code> and <code>upstream</code> on a fork). It does not create local
        branches either.
      </p>

      <h2>Tidy up deleted branches</h2>
      <Explain
        lines={[
          "git fetch --prune",
          "From github.com:you/shop-app",
          " - [deleted]         (none)     -> origin/feature/cart-total",
        ]}
        parts={[
          { code: "git fetch", kind: "act", says: "Download what is new." },
          { code: "--prune", kind: "flag", says: "Also forget remote-tracking branches that were deleted on GitHub. It deletes only those references, never your own branches or files." },
          { code: "- [deleted]", kind: "other", says: "origin/feature/cart-total is gone. Your own feature/cart-total branch stays until you delete it yourself." },
        ]}
        say="Git, download what is new and forget branches GitHub no longer has."
      />

      <h2>If something goes wrong</h2>
      <div className="tbl"><table>
        <thead><tr><th>You see</th><th>What to do</th></tr></thead>
        <tbody>
          <tr><td><code>fatal: not a git repository</code></td><td>You are in the wrong folder. Run <code>cd</code> into your repo first. See <Link href="/learn/git-errors">Git error messages</Link>.</td></tr>
          <tr><td><code>fatal: Need to specify how to reconcile divergent branches.</code></td><td>Run <code>git pull --rebase</code>.</td></tr>
          <tr><td><code>Your local changes to the following files would be overwritten by merge</code> or <code>cannot pull with rebase: You have unstaged changes.</code></td><td>You edited a file and did not commit it. Commit it first (or run <code>git stash</code> to put your edits aside), then pull. Your files were not changed.</td></tr>
          <tr><td><code>CONFLICT (content): Merge conflict in</code></td><td>You both changed the same lines. Fix the file, <code>git add</code> it, then <code>git rebase --continue</code>. Or <code>git rebase --abort</code> to put everything back as it was before the pull.</td></tr>
          <tr><td>Status says up to date, but GitHub has more</td><td>You have not fetched. Run <code>git fetch</code>, then <code>git status</code>.</td></tr>
        </tbody>
      </table></div>

      <h2>Which one should you use?</h2>
      <ul>
        <li>Start of the day, or before you push: <code>git pull --rebase</code>.</li>
        <li>Not sure what changed, or you have work in progress: <code>git fetch</code>, look, then pull.</li>
        <li>Just checking: <code>git fetch</code> is always safe. It never touches your files.</li>
      </ul>
      <p>
        New to branches and HEAD? <Link href="/learn/how-git-works">How Git works</Link> explains
        them with a diagram.
      </p>

      <p className="note">
        Every command and message on this page was reproduced with Git 2.43.0 on 15 December 2026,
        using a test repo standing in for GitHub; only the address was changed to a GitHub style
        one. Official reference: <a href="https://git-scm.com/docs/git-fetch">git fetch</a>,{" "}
        <a href="https://git-scm.com/docs/git-pull">git pull</a> and{" "}
        <a href="https://git-scm.com/docs/git-branch">git branch</a> on git-scm.com, and
        GitHub&apos;s <a href="https://docs.github.com/en/get-started/using-git/getting-changes-from-a-remote-repository">Getting changes from a remote repository</a>.
      </p>
    </Article>
  );
}
