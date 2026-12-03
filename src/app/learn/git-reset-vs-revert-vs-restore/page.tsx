import Link from "next/link";
import Article, { articleMetadata } from "@/components/Article";
import Cmd from "@/components/Cmd";
import Explain from "@/components/Explain";

const slug = "git-reset-vs-revert-vs-restore";
export const metadata = articleMetadata(slug);

export default function Page() {
  return (
    <Article
      slug={slug}
      lede="Three commands, three jobs. restore fixes files, reset moves your branch back, revert cancels a commit that is already shared. Pick by asking one question: did I push it?"
    >
      <h2 style={{ marginTop: 0 }}>The short answer</h2>
      <div className="tbl"><table>
        <thead><tr><th>Command</th><th>What it changes</th><th>Safe after you push?</th></tr></thead>
        <tbody>
          <tr><td><code>git restore</code></td><td>Files in your folder, or what is staged</td><td>Yes, it never touches commits</td></tr>
          <tr><td><code>git reset</code></td><td>Where your branch points: it removes commits from the branch</td><td>No. Use it only on commits nobody else has</td></tr>
          <tr><td><code>git revert</code></td><td>Adds a new commit that cancels an old one</td><td>Yes. This is the safe way to undo shared work</td></tr>
        </tbody>
      </table></div>

      <h2>git restore: undo changes to files</h2>
      <Explain
        lines={["git restore cart.js"]}
        parts={[
          { code: "git", kind: "tool", says: "The Git program." },
          { code: "restore", kind: "act", says: "Put a file back. With nothing else, it makes the file match the staging area, throwing away edits you have not staged. Usually gone for good." },
          { code: "cart.js", kind: "val", says: "Which file. Prints nothing when it works." },
        ]}
        say="Git, throw away my unstaged edits to cart.js."
      />
      <Explain
        lines={["git restore --staged cart.js"]}
        parts={[
          { code: "git restore", kind: "act", says: "Put something back." },
          { code: "--staged", kind: "flag", says: "Only the staging area: take the file out of the next commit. Your edits stay in the file, so nothing is lost." },
          { code: "cart.js", kind: "val", says: "Which file." },
        ]}
        say="Git, unstage cart.js but keep my edits."
      />
      <Explain
        lines={["git restore --source=HEAD~2 cart.js"]}
        parts={[
          { code: "git restore", kind: "act", says: "Put a file back." },
          { code: "--source=", kind: "flag", says: "Take the file from this commit instead of the staging area." },
          { code: "HEAD~2", kind: "val", says: "Two commits before the one you are on. HEAD means where you are now, ~1 is one commit back, ~2 is two." },
          { code: "cart.js", kind: "val", says: "Which file. Only this file changes; your commits do not." },
        ]}
        say="Git, give me cart.js as it was two commits ago."
      />
      <p>
        You will also see older forms of the same thing: <code>git checkout -- file</code> and{" "}
        <code>git reset HEAD file</code>. They still work. <code>restore</code> is the clearer name.
      </p>

      <h2>git reset: move your branch back</h2>
      <p>
        Reset moves your branch to an earlier commit. The mode decides what happens to
        the changes from the commits you step back over:
      </p>
      <Explain
        lines={["git reset --soft HEAD~1"]}
        parts={[
          { code: "git", kind: "tool", says: "The Git program." },
          { code: "reset", kind: "act", says: "Move your branch back to an earlier commit." },
          { code: "--soft", kind: "flag", says: "Keep the changes from the undone commit, already staged, ready to commit again. Prints nothing." },
          { code: "HEAD~1", kind: "val", says: "Where to move to: one commit before where you are now. So this undoes your last commit." },
        ]}
        say="Git, undo my last commit but keep its changes staged."
      />
      <Explain
        lines={["git reset HEAD~1", "Unstaged changes after reset:", "M\tcart.js"]}
        parts={[
          { code: "git reset", kind: "act", says: "Move your branch back." },
          { code: "HEAD~1", kind: "val", says: "One commit back. With no mode named, Git uses --mixed: the changes stay in your files, but unstaged." },
          { code: "M  cart.js", kind: "other", says: "The output: cart.js still has the changes (M means modified), not staged yet." },
        ]}
        say="Git, undo my last commit and leave its changes in my files, unstaged."
      />
      <Explain
        lines={["git reset --hard HEAD~1", "HEAD is now at 4ab5a62 feat: add tax"]}
        parts={[
          { code: "git reset", kind: "act", says: "Move your branch back." },
          { code: "--hard", kind: "flag", says: "Also make your files and staging area match that commit. The undone commit's changes AND any uncommitted edits are deleted from your files." },
          { code: "HEAD~1", kind: "val", says: "One commit back." },
          { code: "HEAD is now at…", kind: "other", says: "The output: the commit you are on now." },
        ]}
        say="Git, undo my last commit and throw its changes away."
      />
      <Explain
        lines={["git reset --hard origin/main"]}
        parts={[
          { code: "git reset --hard", kind: "act", says: "Move your branch and make your files match, deleting uncommitted work." },
          { code: "origin/main", kind: "val", says: "Where to move to: your copy of GitHub's main, from your last fetch. Run git fetch first so it is up to date." },
        ]}
        say="Git, make my branch exactly match GitHub's main, and throw away my local changes."
      />
      <div className="tbl"><table>
        <thead><tr><th>Mode</th><th>Commit</th><th>Staging area</th><th>Your files</th><th>Use when</th></tr></thead>
        <tbody>
          <tr><td><code>--soft</code></td><td>undone</td><td>kept</td><td>kept</td><td>Redo the commit differently</td></tr>
          <tr><td><code>--mixed</code></td><td>undone</td><td>cleared</td><td>kept</td><td>Choose again what to stage</td></tr>
          <tr><td><code>--hard</code></td><td>undone</td><td>cleared</td><td>deleted</td><td>Throw everything away</td></tr>
        </tbody>
      </table></div>
      <div className="callout warn">
        <p>
          Reset rewrites history. If the commits are already on GitHub, your branch and
          the team&apos;s copy no longer agree, and the only way to push is a force push that
          breaks everyone else&apos;s copy. For pushed commits, use revert.
        </p>
      </div>

      <h2>git revert: undo a pushed commit safely</h2>
      <Explain
        lines={[
          "git revert f999f29",
          '[main 13f4919] Revert "feat: add cart total"',
          " 1 file changed, 1 deletion(-)",
        ]}
        parts={[
          { code: "git", kind: "tool", says: "The Git program." },
          { code: "revert", kind: "act", says: "Make a new commit that does the opposite of an old one. Git opens your editor with the message Revert \"…\": save and close it to accept." },
          { code: "f999f29", kind: "val", says: "Which commit to cancel: its ID from git log --oneline." },
          { code: "[main 13f4919] Revert…", kind: "other", says: "The output: the new commit's ID. The old commit is still in the history." },
        ]}
        say="Git, add a commit that cancels commit f999f29."
      />
      <p>Then <code>git push</code> shares the fix like any other commit.</p>
      <Explain
        lines={["git revert -m 1 8e7d6c5"]}
        parts={[
          { code: "git revert", kind: "act", says: "Cancel a commit with a new one." },
          { code: "-m 1", kind: "flag", says: "Short for --mainline. A merge commit has two parents (the two branches it joined), so Git needs to know which side to keep. 1 is the branch you merged into, usually main." },
          { code: "8e7d6c5", kind: "val", says: "The merge commit to cancel." },
        ]}
        say="Git, cancel this merge and keep main's side."
      />
      <p>
        The bad commit stays in history, and a new commit cancels it. Nobody&apos;s copy breaks,
        which is why teams use revert to roll back a bad change on a live system. On
        GitHub, a merged pull request also has a <strong>Revert</strong> button that opens a
        new pull request doing the same thing.
      </p>

      <h2>git revert vs git reset</h2>
      <p>
        Both undo a commit. The difference is what happens to history.{" "}
        <code>git reset</code> deletes the commit from your branch, as if it never happened.{" "}
        <code>git revert</code> keeps the commit and adds a new one that cancels it.
      </p>
      <div className="tbl"><table>
        <thead><tr><th></th><th><code>git reset</code></th><th><code>git revert</code></th></tr></thead>
        <tbody>
          <tr><td>Old commit</td><td>Removed from the branch</td><td>Stays in history</td></tr>
          <tr><td>New commit</td><td>None</td><td>Yes, the &ldquo;undo&rdquo; commit</td></tr>
          <tr><td>Already pushed?</td><td>Needs a force push. Avoid</td><td>Push normally. Safe</td></tr>
          <tr><td>Best for</td><td>Cleaning up local work</td><td>Rolling back shared work</td></tr>
        </tbody>
      </table></div>
      <p>
        Rule of thumb: not pushed yet, reset is fine. Already pushed, use revert.
      </p>

      <h2>&ldquo;git restore is not a git command&rdquo;</h2>
      <Cmd lines={[
        "git: 'restore' is not a git command. See 'git --help'.",
      ]} />
      <p>
        <code>git restore</code> arrived in Git 2.23 (2019). If you see this, your Git is older.
        Check with <code>git --version</code>, then update Git. Until then, the older commands do
        the same job:
      </p>
      <Explain
        lines={["git checkout -- cart.js"]}
        parts={[
          { code: "git checkout", kind: "act", says: "The older all-in-one command. With a file name, it puts the file back, like git restore cart.js." },
          { code: "--", kind: "other", says: "Means: what follows is a file name, not a branch name." },
          { code: "cart.js", kind: "val", says: "Which file. Unstaged edits are thrown away." },
        ]}
        say="Git (old style), throw away my unstaged edits to cart.js."
      />
      <Explain
        lines={["git reset HEAD cart.js"]}
        parts={[
          { code: "git reset", kind: "act", says: "With a file name, reset only unstages that file. Your edits stay. Same as git restore --staged cart.js." },
          { code: "HEAD", kind: "val", says: "Make the staged copy match the commit you are on." },
          { code: "cart.js", kind: "val", says: "Which file." },
        ]}
        say="Git (old style), unstage cart.js."
      />

      <h2>How to undo git restore</h2>
      <p>
        There is no <code>git unrestore</code>. What you can get back depends on which
        restore you ran, and on one question: did you ever <code>git add</code> those changes?
      </p>
      <div className="tbl"><table>
        <thead><tr><th>You ran</th><th>Can you get it back?</th></tr></thead>
        <tbody>
          <tr><td><code>git restore --staged cart.js</code></td><td>Nothing was lost. Your edits are still in the file. Run <code>git add cart.js</code> to stage it again.</td></tr>
          <tr><td><code>git restore cart.js</code> on edits you never staged</td><td>Not from Git. Git never saved them. Try your editor&apos;s undo, or its local history (in VS Code: the Timeline view).</td></tr>
          <tr><td>A restore (or <code>reset --hard</code>) that threw away changes you had staged</td><td>Usually yes. <code>git add</code> saved a copy inside Git. Find it with <code>git fsck</code>, below.</td></tr>
        </tbody>
      </table></div>
      <p>
        Example: you staged a change to <code>cart.js</code>, then threw it away with{" "}
        <code>git restore --source=HEAD --staged --worktree cart.js</code>. Ask Git for saved
        content that nothing points to any more:
      </p>
      <Explain
        lines={[
          "git fsck --lost-found",
          "dangling blob 2603611791496885552e64e8fb401dd13728a40b",
        ]}
        parts={[
          { code: "git", kind: "tool", says: "The tool." },
          { code: "fsck", kind: "act", says: "Short for file system check. Git checks its own storage and lists anything broken or left over. It does not change your files." },
          { code: "--lost-found", kind: "flag", says: "Also copy every left-over piece into a folder, .git/lost-found, so you can open them like normal files." },
          { code: "dangling blob 2603611…", kind: "other", says: "The output. A blob is Git's word for the saved contents of one file. Dangling means no commit and no staging area points to it any more. That is your thrown-away version. The long string is its ID (hash)." },
        ]}
        say="Git, check your storage and put any file contents nothing points to into a lost-and-found folder."
      />
      <p>Look inside it to make sure it is the one you want:</p>
      <Explain
        lines={[
          "git show 2603611",
          "total = 0",
          "tax = 0.13",
        ]}
        parts={[
          { code: "git", kind: "tool", says: "The tool." },
          { code: "show", kind: "act", says: "Print an object Git has saved. Read only." },
          { code: "2603611", kind: "val", says: "Which object: the first 7 characters of the blob ID from git fsck are enough." },
          { code: "total = 0 …", kind: "other", says: "The output: the file contents you thought were gone." },
        ]}
        say="Git, print the saved file contents with the ID starting 2603611."
      />
      <p>
        If it is right, copy it back over the file with{" "}
        <code>git show 2603611 &gt; cart.js</code>. The <code>&gt;</code> sends the output into{" "}
        <code>cart.js</code> instead of the screen, replacing what is in it. The same copy also
        sits in <code>.git/lost-found/other/</code>, named by its ID.
      </p>

      <h2>&ldquo;I think I lost it&rdquo;: git reflog</h2>
      <p>Git keeps a diary of everywhere your HEAD has been. A hard reset is usually not the end:</p>
      <Explain
        lines={[
          "git reflog -2",
          "4ab5a62 HEAD@{0}: reset: moving to HEAD~1",
          "f999f29 HEAD@{1}: commit: feat: add cart total",
        ]}
        parts={[
          { code: "git", kind: "tool", says: "The Git program." },
          { code: "reflog", kind: "act", says: "Short for reference log: every place HEAD has been, newest first. Read only, and kept only on your computer." },
          { code: "-2", kind: "flag", says: "Show only the last 2 entries." },
          { code: "HEAD@{1}: commit: …", kind: "other", says: "The line just before the reset: the commit you were on. Its ID is f999f29." },
        ]}
        say="Git, where was I before that reset?"
      />
      <Explain
        lines={["git reset --hard f999f29", "HEAD is now at f999f29 feat: add cart total"]}
        parts={[
          { code: "git reset --hard", kind: "act", says: "Move your branch, and your files, to a commit." },
          { code: "f999f29", kind: "val", says: "The commit ID from the reflog. Your branch is back where it was. (Or keep it on a new branch instead: git branch rescue f999f29.)" },
        ]}
        say="Git, take my branch back to commit f999f29."
      />
      <p>
        By default, reflog entries last about 90 days, but only about 30 for commits no
        branch points to any more, which is the usual case right after a reset. The
        reflog only lives on your computer. And it cannot bring back edits you never
        committed. Staged ones can usually be found with <code>git fsck</code> (see above); edits
        you never staged are gone after <code>restore</code> or <code>reset --hard</code>. Commit often.
      </p>

      <h2>Which one do I need?</h2>
      <div className="tbl"><table>
        <thead><tr><th>Situation</th><th>Fix</th></tr></thead>
        <tbody>
          <tr><td>Edited a file and want the original back</td><td><code>git restore file</code></td></tr>
          <tr><td>Staged the wrong file</td><td><code>git restore --staged file</code></td></tr>
          <tr><td>Typo in the last commit message (not pushed)</td><td><code>git commit --amend -m &quot;new message&quot;</code></td></tr>
          <tr><td>Forgot a file in the last commit (not pushed)</td><td><code>git add file</code>, then <code>git commit --amend --no-edit</code></td></tr>
          <tr><td>Undo the last commit, keep the work (not pushed)</td><td><code>git reset --soft HEAD~1</code></td></tr>
          <tr><td>Bad commit already pushed</td><td><code>git revert &lt;sha&gt;</code>, then push</td></tr>
          <tr><td>Committed on main by mistake (not pushed)</td><td><code>git switch -c feature/x</code>, <code>git switch main</code>, <code>git reset --hard origin/main</code></td></tr>
          <tr><td>Lost commits after a reset or a bad rebase</td><td><code>git reflog</code>, then <code>git reset --hard &lt;sha&gt;</code></td></tr>
          <tr><td>Committed a password or key</td><td>Change the password or key first. Removing it from history comes second</td></tr>
        </tbody>
      </table></div>

      <h2>The interview answer</h2>
      <p>
        &ldquo;Reset moves the branch back and rewrites history, so I only use it on commits I
        haven&apos;t shared. Revert adds a new commit that cancels the old one, so it is safe
        for anything already pushed. Restore works on files, not commits.&rdquo;
      </p>
      <p>
        Push failing after you fixed things? See <Link href="/learn/git-push-rejected-fetch-first">git push rejected (fetch first)</Link>.
      </p>
      <p className="note">
        Every command output on this page was reproduced with Git 2.43.0 in a test repository on
        2 December 2026. Your commit IDs will be different. Official reference:{" "}
        <a href="https://git-scm.com/docs/git-restore">git restore</a>,{" "}
        <a href="https://git-scm.com/docs/git-reset">git reset</a>,{" "}
        <a href="https://git-scm.com/docs/git-revert">git revert</a> and{" "}
        <a href="https://git-scm.com/docs/git-reflog">git reflog</a> on git-scm.com.
      </p>
    </Article>
  );
}
