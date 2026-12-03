import Link from "next/link";
import Article, { articleMetadata } from "@/components/Article";
import ErrorGuides from "@/components/ErrorGuides";
import Cmd from "@/components/Cmd";
import Explain from "@/components/Explain";

const slug = "git-push-rejected-fetch-first";
export const metadata = articleMetadata(slug);

export default function Page() {
  return (
    <Article
      slug={slug}
      lede="Git refused your push because GitHub has commits you don't have yet. Nothing is broken and nothing is lost. Get their work first, then push again."
    >
      <h2 style={{ marginTop: 0 }}>The error</h2>
      <p>You run <code>git push</code> and see this:</p>
      <Cmd lines={[
        "To github.com:you/shop-app.git",
        " ! [rejected]        main -> main (fetch first)",
        "error: failed to push some refs to 'github.com:you/shop-app.git'",
        "hint: Updates were rejected because the remote contains work that you do not",
        "hint: have locally. This is usually caused by another repository pushing to",
        "hint: the same ref. If you want to integrate the remote changes, use",
        "hint: 'git pull' before pushing again.",
      ]} />
      <p>
        If you already downloaded their commits but have not combined them, Git says{" "}
        <code>(non-fast-forward)</code> instead. The cause and the fix are the same.
      </p>

      <h2>A few words first</h2>
      <ul>
        <li><strong>Remote:</strong> the copy of your repo on GitHub. Its usual nickname is <code>origin</code>.</li>
        <li><strong>Push:</strong> upload your new commits to the remote. <strong>Fetch:</strong> download the remote&apos;s new commits without touching your files. <strong>Pull:</strong> fetch, then combine them into your branch.</li>
        <li><strong>origin/main:</strong> your computer&apos;s memory of where <code>main</code> was on GitHub the last time you fetched. It only updates when you fetch or pull.</li>
        <li><strong>Diverged:</strong> you and GitHub each have commits the other does not.</li>
      </ul>
      <p>
        New to these ideas? <Link href="/learn/how-git-works">How Git works</Link> explains the
        places a change lives, with a diagram.
      </p>

      <h2>What it means</h2>
      <p>
        Someone pushed to the same branch after you last pulled: a teammate, you on another
        computer, or an edit made on the GitHub website. GitHub will not let your push replace
        commits you have never seen, because that would delete their work. This is Git
        protecting the team, not a bug.
      </p>

      <h2>Check first (these commands change nothing)</h2>
      <Explain
        lines={["git fetch", "From github.com:you/shop-app", "   edeff04..1ea1f5c  main       -> origin/main"]}
        parts={[
          { code: "git", kind: "tool", says: "The Git program." },
          { code: "fetch", kind: "act", says: "Download new commits from GitHub and update origin/main. Your own files and your main branch are not touched." },
          { code: "edeff04..1ea1f5c  main -> origin/main", kind: "other", says: "The output: GitHub's main moved from commit edeff04 to 1ea1f5c, and your origin/main now knows it. Your IDs will be different." },
        ]}
        say="Git, download what is new on GitHub, but do not change my work."
      />
      <Explain
        lines={[
          "git status",
          "On branch main",
          "Your branch and 'origin/main' have diverged,",
          "and have 1 and 1 different commits each, respectively.",
        ]}
        parts={[
          { code: "git status", kind: "act", says: "Show where you are. Read only." },
          { code: "have diverged", kind: "other", says: "You have 1 commit GitHub does not have, and GitHub has 1 commit you do not have. That is exactly why the push was refused." },
        ]}
        say="Git, how does my branch compare with GitHub's now?"
      />
      <p>See exactly which commits are on each side:</p>
      <Explain
        lines={["git log --oneline main..origin/main", "1ea1f5c docs: add README"]}
        parts={[
          { code: "git log", kind: "act", says: "List commits. Read only." },
          { code: "--oneline", kind: "flag", says: "One line per commit: short ID and message." },
          { code: "main..origin/main", kind: "val", says: "Read the two dots as: commits in origin/main that main does not have yet. So: what GitHub has that you do not." },
          { code: "1ea1f5c docs: add README", kind: "other", says: "The output: one commit from your teammate." },
        ]}
        say="Git, show me the commits on GitHub that I don't have."
      />
      <Explain
        lines={["git log --oneline origin/main..main", "b5a7801 feat: add tax"]}
        parts={[
          { code: "git log --oneline", kind: "act", says: "List commits, one line each. Read only." },
          { code: "origin/main..main", kind: "val", says: "The other way round: commits in your main that GitHub does not have yet. These are what you are trying to push." },
        ]}
        say="Git, show me my commits that GitHub doesn't have."
      />

      <h2>The fix: pull with --rebase, then push</h2>
      <p>
        On a recent Git, a plain <code>git pull</code> here does not work. It stops and asks you
        to choose how to combine the two sides:
      </p>
      <Cmd lines={[
        "hint: You have divergent branches and need to specify how to reconcile them.",
        "...",
        "fatal: Need to specify how to reconcile divergent branches.",
      ]} />
      <p>Tell it: put my commits on top of theirs.</p>
      <Explain
        lines={["git pull --rebase", "Successfully rebased and updated refs/heads/main."]}
        parts={[
          { code: "git", kind: "tool", says: "The Git program." },
          { code: "pull", kind: "act", says: "Fetch from GitHub, then combine their commits with yours." },
          { code: "--rebase", kind: "flag", says: "Combine by rebasing: Git sets your commits aside, adds theirs, then replays yours on top. You get one straight line of history, and no editor window opens." },
          { code: "Successfully rebased…", kind: "other", says: "The output: done. Your commit now sits after your teammate's." },
        ]}
        say="Git, get GitHub's new commits and put mine on top of them."
      />
      <Explain
        lines={["git push", "To github.com:you/shop-app.git", "   1ea1f5c..eb154ff  main -> main"]}
        parts={[
          { code: "git push", kind: "act", says: "Upload your commits to GitHub. This time it goes through." },
          { code: "1ea1f5c..eb154ff  main -> main", kind: "other", says: "The output: GitHub's main moved forward to your newest commit. No error means it worked." },
        ]}
        say="Git, upload my commits now."
      />
      <p>
        Want this every time without typing <code>--rebase</code>? Run{" "}
        <code>git config --global pull.rebase true</code> once: <code>config</code> changes a
        setting, <code>--global</code> means for all your repos, and <code>pull.rebase true</code>{" "}
        makes every pull rebase. Prefer a merge instead? <code>git pull --no-rebase</code> makes
        a merge commit and opens an editor for its message: save and close it to accept.
      </p>

      <h3>If the pull stops with a conflict</h3>
      <p>You and the other person changed the same lines. Git stops partway:</p>
      <Cmd lines={[
        "CONFLICT (content): Merge conflict in cart.js",
        "error: could not apply ff5f92c... fix: my total",
        "hint: Resolve all conflicts manually, mark them as resolved with",
        "hint: \"git add/rm <conflicted_files>\", then run \"git rebase --continue\".",
      ]} />
      <ol>
        <li>Open the file. Git marked both versions between <code>&lt;&lt;&lt;&lt;&lt;&lt;&lt;</code>, <code>=======</code> and <code>&gt;&gt;&gt;&gt;&gt;&gt;&gt;</code>. Keep the right lines and delete the three marker lines.</li>
        <li>Run <code>git add cart.js</code> (with your file name) to mark it fixed.</li>
        <li>Run <code>git rebase --continue</code> to finish, then <code>git push</code>.</li>
      </ol>
      <p>
        Each step is explained piece by piece in{" "}
        <Link href="/learn/git-errors">Git error messages and how to fix them</Link>. Want to back
        out instead? <code>git rebase --abort</code> puts everything back the way it was before
        the pull.
      </p>

      <div className="callout warn">
        <p>
          <strong>Do not force push.</strong> <code>git push --force</code> makes the error go
          away by deleting the other person&apos;s commits from GitHub. On a shared branch that
          loses a teammate&apos;s work. Many teams block it with a branch rule.
        </p>
      </div>

      <h2>Make it happen less often</h2>
      <ul>
        <li>Pull before you start work each day, and before you push.</li>
        <li>Work on your own branch, not on <code>main</code>. Then a push only touches your branch, and your work joins <code>main</code> through a pull request.</li>
        <li>Push small and often. The fewer commits you hold back, the smaller any conflict is.</li>
      </ul>

      <h2>Other push errors that look similar</h2>
      <div className="tbl"><table>
        <thead><tr><th>You see</th><th>It means</th></tr></thead>
        <tbody>
          <tr><td><code>Permission denied (publickey)</code></td><td>GitHub doesn&apos;t have your SSH key. <Link href="/learn/git-permission-denied-publickey">Full guide</Link>.</td></tr>
          <tr><td><code>Permission to OWNER/REPO.git denied to USER</code> or <code>403</code></td><td>Signed in as the wrong account, or that account can&apos;t write to the repo. <Link href="/learn/git-permission-denied-403">Full guide</Link>.</td></tr>
          <tr><td><code>remote: Repository not found.</code></td><td>A typo in the address, or a private repo your account can&apos;t see. <code>git remote -v</code> (read only) shows the address.</td></tr>
          <tr><td><code>GH013: Repository rule violations</code></td><td>A rule blocks direct pushes to that branch, or a secret was found. Push a branch and open a pull request.</td></tr>
        </tbody>
      </table></div>
      <ErrorGuides current={slug} />
      <p className="note">
        Every message on this page was reproduced with Git 2.43.0 on 2 December 2026, using a
        test repo standing in for GitHub; only the address was changed to a GitHub-style one.
        Official reference: <a href="https://git-scm.com/docs/git-pull">git pull</a> and{" "}
        <a href="https://git-scm.com/docs/git-push">git push</a> on git-scm.com, and GitHub&apos;s{" "}
        <a href="https://docs.github.com/en/get-started/using-git/dealing-with-non-fast-forward-errors">Dealing with non-fast-forward errors</a>.
      </p>
    </Article>
  );
}
