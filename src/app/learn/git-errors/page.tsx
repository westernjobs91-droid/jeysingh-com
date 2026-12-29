import Link from "next/link";
import Article, { articleMetadata } from "@/components/Article";
import Cmd from "@/components/Cmd";
import Explain from "@/components/Explain";

const slug = "git-errors";
export const metadata = articleMetadata(slug);

export default function Page() {
  return (
    <Article
      slug={slug}
      lede="Git error messages look scary, but most of them tell you exactly what went wrong. Find yours below: what it means, what to check first, and the fix. Bigger errors link to a full guide."
    >
      <h2 style={{ marginTop: 0 }}>Find your error</h2>
      <ul className="errlist">
        <li><Link href="/learn/git-not-a-git-repository"><code>fatal: not a git repository</code></Link><br />You are in the wrong folder. Full guide.</li>
        <li><a href="#overwritten"><code>Your local changes to the following files would be overwritten</code></a><br />Switching branches would lose unsaved work.</li>
        <li><a href="#conflict"><code>CONFLICT (content): Merge conflict in</code></a><br />Two branches changed the same lines.</li>
        <li><a href="#conflict"><code>Pulling is not possible because you have unmerged files</code></a><br />A merge is half done.</li>
        <li><a href="#rebase"><code>interactive rebase in progress</code></a><br />A rebase stopped halfway.</li>
        <li><Link href="/learn/git-push-rejected-fetch-first"><code>! [rejected] main -&gt; main (fetch first)</code></Link><br />GitHub has commits you don&apos;t. Full guide.</li>
        <li><Link href="/learn/git-fetch-vs-git-pull"><code>fatal: Need to specify how to reconcile divergent branches.</code></Link><br />Plain git pull stops when you and GitHub both have new commits. Full guide.</li>
        <li><Link href="/learn/git-permission-denied-publickey"><code>Permission denied (publickey)</code></Link><br />GitHub can&apos;t tell who you are over SSH. Full guide.</li>
        <li><Link href="/learn/git-permission-denied-403"><code>Permission to OWNER/REPO.git denied (403)</code></Link><br />Wrong account, or no write access. Full guide.</li>
        <li><Link href="/learn/git-head-detached"><code>HEAD detached at abc1234</code></Link><br />You are on a commit, not a branch. Full guide.</li>
        <li><Link href="/learn/git-reset-vs-revert-vs-restore">Lost work after <code>reset</code> or <code>restore</code></Link><br />Usually still recoverable. Full guide.</li>
      </ul>

      <h2>A few words first</h2>
      <ul>
        <li><strong>Repository (repo):</strong> a project folder that Git tracks. Git keeps its records in a hidden <code>.git</code> folder inside it.</li>
        <li><strong>Branch:</strong> a named line of work, like <code>main</code>. Each branch can hold different versions of your files.</li>
        <li><strong>Working tree:</strong> the files you see and edit in the folder.</li>
        <li><strong>Commit:</strong> a saved snapshot of your files. Anything not committed is not safe yet.</li>
      </ul>
      <p>One rule for every error on this page: read the whole message. Git usually says what to run next.</p>

      <h2 id="not-a-repo">fatal: not a git repository</h2>
      <Cmd lines={["fatal: not a git repository (or any of the parent directories): .git"]} />
      <p>
        Git looked in this folder, and every folder above it, and found no <code>.git</code> folder.
        Nine times out of ten you opened the terminal in the wrong place.
      </p>
      <Explain
        lines={["pwd"]}
        parts={[
          { code: "pwd", kind: "tool", says: "Short for print working directory. The terminal prints the folder you are in right now. Read only." },
        ]}
        say="Terminal, which folder am I in?"
      />
      <Explain
        lines={["cd ~/projects/shop-app"]}
        parts={[
          { code: "cd", kind: "tool", says: "Short for change directory: move into another folder." },
          { code: "~", kind: "other", says: "Your home folder. ~/projects means the projects folder inside it." },
          { code: "/projects/shop-app", kind: "val", says: "The folder to move into. Use the path to your own repo." },
        ]}
        say="Terminal, take me to my shop-app folder."
      />
      <p>Run <code>git status</code> again. If it works, you are in the repo. If you never ran <code>git init</code> or <code>git clone</code> for this project, it is not a repo yet.</p>
      <p>Full guide, with the four usual causes: <Link href="/learn/git-not-a-git-repository">Fix &ldquo;fatal: not a git repository&rdquo;</Link>.</p>

      <h2 id="overwritten">Your local changes would be overwritten</h2>
      <Cmd lines={[
        "error: Your local changes to the following files would be overwritten by checkout:",
        "\tcart.js",
        "Please commit your changes or stash them before you switch branches.",
        "Aborting",
      ]} />
      <p>
        You edited <code>cart.js</code> and did not commit it, and the branch you want has a
        different version of that file. Git stops so it does not wipe your edits. Nothing has
        changed yet. Either commit the work, or put it aside for a moment:
      </p>
      <Explain
        lines={["git stash"]}
        parts={[
          { code: "git", kind: "tool", says: "The tool." },
          { code: "stash", kind: "act", says: "Put your uncommitted changes on a shelf and give you a clean folder. They are saved inside Git, not deleted." },
        ]}
        say="Git, put my unsaved changes aside for now."
      />
      <p>Switch branches, do what you need, come back, then take the changes off the shelf:</p>
      <Explain
        lines={["git stash pop"]}
        parts={[
          { code: "git stash", kind: "what", says: "The shelf of put-aside changes." },
          { code: "pop", kind: "act", says: "Put the most recent changes back into your files and remove them from the shelf." },
        ]}
        say="Git, give me back the changes I put aside."
      />

      <h2 id="conflict">CONFLICT: merge conflict, or &ldquo;unmerged files&rdquo;</h2>
      <Cmd lines={[
        "Auto-merging cart.js",
        "CONFLICT (content): Merge conflict in cart.js",
        "Automatic merge failed; fix conflicts and then commit the result.",
      ]} />
      <p>
        Both branches changed the same line, and Git will not guess which one you want. Until you
        finish, other commands refuse to run, which is where this one comes from:
      </p>
      <Cmd lines={[
        "error: Pulling is not possible because you have unmerged files.",
        "hint: Fix them up in the work tree, and then use 'git add/rm <file>'",
        "hint: as appropriate to mark resolution and make a commit.",
        "fatal: Exiting because of an unresolved conflict.",
      ]} />
      <p>Open the file. Git marked both versions:</p>
      <Cmd lines={[
        ["<<<<<<< HEAD", "start of your version (the branch you are on)"],
        "total = 2",
        ["=======", "divider"],
        "total = 1",
        [">>>>>>> tax", "end of the version from the tax branch"],
      ]} />
      <p>
        Edit it so only the lines you want are left, and delete all three marker lines. Then tell
        Git it is fixed and finish the merge:
      </p>
      <Explain
        lines={["git add cart.js"]}
        parts={[
          { code: "git", kind: "tool", says: "The tool." },
          { code: "add", kind: "act", says: "Stage the file. During a conflict, this also means: I fixed this one." },
          { code: "cart.js", kind: "val", says: "The file you fixed. git status lists every file still marked both modified." },
        ]}
        say="Git, cart.js is fixed."
      />
      <Explain
        lines={["git commit"]}
        parts={[
          { code: "git", kind: "tool", says: "The tool." },
          { code: "commit", kind: "act", says: "Save the finished merge. Git fills in a message like \"Merge branch 'tax'\"; save and close the editor to accept it." },
        ]}
        say="Git, save the finished merge."
      />
      <p>Want out instead? This puts everything back to how it was before the merge:</p>
      <Explain
        lines={["git merge --abort"]}
        parts={[
          { code: "git merge", kind: "act", says: "The merge command." },
          { code: "--abort", kind: "flag", says: "Cancel the merge in progress and return your branch and files to exactly how they were before you started it." },
        ]}
        say="Git, cancel this merge."
      />

      <h2 id="rebase">interactive rebase in progress</h2>
      <p>
        A rebase replays your commits one by one, and it has stopped on one of them, often because
        of a conflict. <code>git status</code> shows it on the first line, and your branch name
        disappears for a while: <code>git branch</code> shows <code>(no branch, rebasing main)</code>.
        Fix the conflict the same way as above (edit, then <code>git add</code>), then carry on:
      </p>
      <Explain
        lines={["git rebase --continue"]}
        parts={[
          { code: "git rebase", kind: "act", says: "The rebase command." },
          { code: "--continue", kind: "flag", says: "I fixed this step, replay the next commit. Repeat until Git says it is done." },
        ]}
        say="Git, I fixed it, keep going."
      />
      <p>
        Or cancel the whole thing with <code>git rebase --abort</code>, which puts your branch
        back exactly as it was. More on why your HEAD looks detached during a rebase in{" "}
        <Link href="/learn/git-head-detached">Fix &ldquo;HEAD detached at&rdquo;</Link>.
      </p>

      <h2>Official reference</h2>
      <p>
        For every option of these commands, the Git manual is the source of truth:{" "}
        <a href="https://git-scm.com/docs/git-stash">git stash</a>,{" "}
        <a href="https://git-scm.com/docs/git-merge">git merge</a>,{" "}
        <a href="https://git-scm.com/docs/git-rebase">git rebase</a> and{" "}
        <a href="https://git-scm.com/docs/git-status">git status</a> on git-scm.com.
      </p>
      <p className="note">
        Every message on this page was copied from Git 2.43.0 in a test repository on 2 December 2026.
      </p>
    </Article>
  );
}
