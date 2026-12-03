import Link from "next/link";
import Article, { articleMetadata } from "@/components/Article";
import ErrorGuides from "@/components/ErrorGuides";
import Cmd from "@/components/Cmd";
import Explain from "@/components/Explain";

const slug = "git-head-detached";
export const metadata = articleMetadata(slug);

export default function Page() {
  return (
    <Article
      slug={slug}
      lede="Nothing is broken. You are standing on one commit instead of on a branch. If you only looked around, one command takes you back. If you made commits there, one command keeps them."
    >
      <h2 style={{ marginTop: 0 }}>The message</h2>
      <p>You run <code>git status</code> and the first line is not &ldquo;On branch main&rdquo;. It is this:</p>
      <Cmd lines={[
        "HEAD detached at 8eb9869",
        "nothing to commit, working tree clean",
      ]} />
      <p>Or, if you got there from a tag, you see the tag name instead of a hash: <code>HEAD detached at v1.2.0</code>.</p>

      <h2>A few words first</h2>
      <ul>
        <li><strong>Commit:</strong> a saved snapshot of your project. Every commit has an ID called a <strong>hash</strong>, a long string like <code>8eb9869...</code>. Git usually shows only the first 7 characters.</li>
        <li><strong>Branch:</strong> a name that points at one commit, like a bookmark. When you commit on a branch, the bookmark moves forward to your new commit.</li>
        <li><strong>Tag:</strong> a name for one commit that never moves, usually a release like <code>v1.2.0</code>.</li>
        <li><strong>HEAD:</strong> Git&apos;s word for &ldquo;where you are right now&rdquo;. Normally HEAD points at a branch, and the branch points at a commit.</li>
        <li><strong>Detached HEAD:</strong> HEAD points straight at a commit, with no branch in between. You can look, build and even commit, but no bookmark follows you.</li>
      </ul>

      <h2>How you got here</h2>
      <div className="tbl"><table>
        <thead><tr><th>You did</th><th>Why HEAD detached</th></tr></thead>
        <tbody>
          <tr><td><code>git checkout 8eb9869</code> (a hash)</td><td>You asked for a commit, not a branch.</td></tr>
          <tr><td><code>git checkout v1.2.0</code> or <code>git switch --detach v1.2.0</code></td><td>A tag never moves, so Git cannot put you &ldquo;on&rdquo; it.</td></tr>
          <tr><td><code>git checkout origin/main</code></td><td>That is a read-only copy of GitHub&apos;s branch, not your own branch.</td></tr>
          <tr><td>An interactive rebase stopped halfway</td><td>Git detaches while it replays commits. <code>git status</code> says &ldquo;rebase in progress&rdquo;.</td></tr>
          <tr><td>Clicked an old commit in an editor or GitHub Desktop and chose &ldquo;checkout&rdquo;</td><td>Same as the first row, done for you.</td></tr>
        </tbody>
      </table></div>
      <p>When you check out a commit by hash, Git warns you right then. This is the real text from Git 2.43:</p>
      <Cmd lines={[
        "Note: switching to '8eb9869'.",
        "",
        "You are in 'detached HEAD' state. You can look around, make experimental",
        "changes and commit them, and you can discard any commits you make in this",
        "state without impacting any branches by switching back to a branch.",
        "",
        "If you want to create a new branch to retain commits you create, you may",
        "do so (now or later) by using -c with the switch command. Example:",
        "",
        "  git switch -c <new-branch-name>",
        "",
        "Or undo this operation with:",
        "",
        "  git switch -",
        "",
        "Turn off this advice by setting config variable advice.detachedHead to false",
        "",
        "HEAD is now at 8eb9869 feat: add cart taxes",
      ]} />

      <h2>Check first (these commands change nothing)</h2>
      <Explain
        lines={["git status"]}
        parts={[
          { code: "git", kind: "tool", says: "The tool. Every Git command starts with it." },
          { code: "status", kind: "act", says: "The action: tell me where I am and what has changed. Read only." },
        ]}
        say="Git, where am I and what have I changed?"
      />
      <p>
        If the first line says <code>HEAD detached at</code>, you have not made any commits since you got
        here. If it says <code>HEAD detached from</code>, you have. That one word tells you which fix you need.
        If it says <code>interactive rebase in progress</code>, skip to the rebase section below.
      </p>
      <Explain
        lines={[
          "git log --oneline -3",
          "0ffc63c fix: hotfix on old release",
          "8eb9869 feat: add cart taxes",
          "d38f7b6 docs: add README",
        ]}
        parts={[
          { code: "git", kind: "tool", says: "The tool." },
          { code: "log", kind: "act", says: "The action: list commits, newest first, starting from where HEAD is. Read only." },
          { code: "--oneline", kind: "flag", says: "One line per commit: the short hash, then the message." },
          { code: "-3", kind: "flag", says: "Show only the last 3 commits. Any number works." },
          { code: "0ffc63c fix: ...", kind: "other", says: "The output. The top line is the commit you are on. Copy its hash somewhere safe if you made it yourself." },
        ]}
        say="Git, show me the last three commits from where I am, one line each."
      />

      <h2>Fix 1: you only looked around</h2>
      <p>No commits made? Go back to your branch. Nothing is lost, because there is nothing to lose.</p>
      <Explain
        lines={["git switch main"]}
        parts={[
          { code: "git", kind: "tool", says: "The tool." },
          { code: "switch", kind: "act", says: "The action: move to a branch. Your files change to match that branch." },
          { code: "main", kind: "val", says: "Which branch. Use your own branch name if it is not main (git branch lists them)." },
        ]}
        say="Git, put me back on the main branch."
      />
      <p>
        <code>git switch -</code> also works. The <code>-</code> means &ldquo;wherever I was
        before&rdquo;, like the back button in a browser.
      </p>

      <h2>Fix 2: you made commits and want to keep them</h2>
      <p>Give your commits a branch to live on, before you switch anywhere else:</p>
      <Explain
        lines={[
          "git switch -c rescue",
          "Switched to a new branch 'rescue'",
        ]}
        parts={[
          { code: "git", kind: "tool", says: "The tool." },
          { code: "switch", kind: "act", says: "The action: move to a branch." },
          { code: "-c", kind: "flag", says: "Short for --create. Make the branch first, right here on the commit you are on, then move onto it." },
          { code: "rescue", kind: "val", says: "The new branch name. Pick any name that says what the work is, like hotfix-tax." },
          { code: "Switched to a new branch 'rescue'", kind: "other", says: "What Git prints. git status now says \"On branch rescue\": you are no longer detached." },
        ]}
        say="Git, create a branch called rescue right where I am, and put me on it."
      />
      <p>Your commits are now safe. From here you can push the branch and open a pull request, or merge it into main.</p>

      <h2>Fix 3: you already switched away</h2>
      <p>If you made commits and then switched to main, Git warned you on the way out:</p>
      <Cmd lines={[
        "Warning: you are leaving 1 commit behind, not connected to",
        "any of your branches:",
        "",
        "  0ffc63c fix: hotfix on old release",
        "",
        "If you want to keep it by creating a new branch, this may be a good time",
        "to do so with:",
        "",
        " git branch <new-branch-name> 0ffc63c",
        "",
        "Switched to branch 'main'",
      ]} />
      <p>The commit still exists. Put a branch on it using the hash from the warning:</p>
      <Explain
        lines={["git branch rescue 0ffc63c"]}
        parts={[
          { code: "git", kind: "tool", says: "The tool." },
          { code: "branch", kind: "act", says: "Here, the action is: create a branch. It does not move you; you stay on main." },
          { code: "rescue", kind: "val", says: "The new branch name." },
          { code: "0ffc63c", kind: "val", says: "Which commit the branch should point at: the hash Git printed in the warning." },
        ]}
        say="Git, make a branch called rescue that points at commit 0ffc63c, but leave me where I am."
      />
      <p>Closed the terminal and lost the hash? Git keeps a diary of every place HEAD has been:</p>
      <Explain
        lines={[
          "git reflog -5",
          "81c5272 HEAD@{0}: checkout: moving from 0ffc63cac003e7e736d2c7bf9258ac9f9fc44f2f to main",
          "0ffc63c HEAD@{1}: commit: fix: hotfix on old release",
          "8eb9869 HEAD@{2}: checkout: moving from main to v1.2.0",
        ]}
        parts={[
          { code: "git", kind: "tool", says: "The tool." },
          { code: "reflog", kind: "act", says: "Short for reference log: a list of every place HEAD has pointed, newest first. Read only. It is kept only on your computer, not on GitHub." },
          { code: "-5", kind: "flag", says: "Show only the last 5 entries." },
          { code: "HEAD@{1}", kind: "other", says: "\"Where HEAD was one move ago.\" Find the line that says commit: with your message, and use its hash in git branch rescue <hash>." },
        ]}
        say="Git, show me the last five places I have been."
      />
      <p>
        The reflog is the same safety net that saves people after a bad <code>git reset</code>. More on
        that in <Link href="/learn/git-reset-vs-revert-vs-restore">git revert vs reset vs restore</Link>.
      </p>

      <h2>If a rebase is in progress, do not switch</h2>
      <p>During a rebase, detached HEAD is normal. <code>git branch</code> shows it plainly:</p>
      <Cmd lines={[
        "* (no branch, rebasing main)",
        "  main",
      ]} />
      <p>Finish the rebase, or cancel it and put everything back the way it was:</p>
      <Explain
        lines={["git rebase --abort"]}
        parts={[
          { code: "git", kind: "tool", says: "The tool." },
          { code: "rebase", kind: "act", says: "Rebase replays your commits on top of another commit, one by one." },
          { code: "--abort", kind: "flag", says: "Stop the rebase and return the branch to exactly how it was before you started. Use --continue instead once you have fixed and staged a stopped step." },
        ]}
        say="Git, cancel this rebase and put my branch back how it was."
      />

      <h2>Why &ldquo;git switch v1.2.0&rdquo; refuses</h2>
      <p>
        <code>git switch</code> is the newer, safer command, and it will not detach HEAD unless you ask:
      </p>
      <Cmd lines={[
        "fatal: a branch is expected, got tag 'v1.2.0'",
        "hint: If you want to detach HEAD at the commit, try again with the --detach option.",
      ]} />
      <p>To look at an old release on purpose, say so:</p>
      <Explain
        lines={[
          "git switch --detach v1.2.0",
          "HEAD is now at 8eb9869 feat: add cart taxes",
        ]}
        parts={[
          { code: "git", kind: "tool", says: "The tool." },
          { code: "switch", kind: "act", says: "Move somewhere." },
          { code: "--detach", kind: "flag", says: "Yes, I know this is not a branch. Detach HEAD and put me on this commit." },
          { code: "v1.2.0", kind: "val", says: "Where to go: the commit the v1.2.0 tag points at. A hash works too." },
        ]}
        say="Git, I know it is not a branch: take me to the v1.2.0 release so I can look around."
      />
      <p>
        That is the habit worth building: look at old code with <code>--detach</code>, and if you
        start changing things, run <code>git switch -c</code> before your first commit.
      </p>
      <ErrorGuides current={slug} />
      <p className="note">
        Every message on this page was copied from Git 2.43.0 in a test repository on 1 December 2026.
        Official reference: <a href="https://git-scm.com/docs/git-switch">git switch</a> and{" "}
        <a href="https://git-scm.com/docs/git-reflog">git reflog</a> on git-scm.com.
      </p>
    </Article>
  );
}
