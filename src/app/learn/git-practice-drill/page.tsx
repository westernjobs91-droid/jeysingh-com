import Link from "next/link";
import Article, { articleMetadata } from "@/components/Article";
import Cmd from "@/components/Cmd";
import Explain from "@/components/Explain";
import GitFlow from "@/components/GitFlow";

const slug = "git-practice-drill";
export const metadata = articleMetadata(slug);

const repo = "https://github.com/azureawscert-a11y/git-github-labs";

export default function Page() {
  return (
    <Article
      slug={slug}
      lede="Reading about Git is not the same as doing it. This is a real drill from my labs: a practice project with a mess in it, a short work ticket, and a checker that tells you PASS or FAIL. Free, about 30 minutes. Every step shows what you should see."
    >
      <h2 style={{ marginTop: 0 }}>The ticket</h2>
      <p>
        A cafe manager made three changes to the menu file, <code>menu.txt</code>, but never
        committed them in Git: a new latte price, a new iced tea line, and a test line they typed
        while checking the layout. They want:
      </p>
      <ul>
        <li>the latte price saved on its own,</li>
        <li>the iced tea line saved on its own, so either change can be undone later,</li>
        <li>and the test line thrown away. It must never be committed.</li>
      </ul>
      <p>Halfway through, the manager calls back with a different iced tea price.</p>
      <p>
        <strong>What you will learn:</strong> to look at your changes before saving them, and
        to save only some of the changes in a file. Developers do this every day.
      </p>

      <h2>A few words first</h2>
      <ul>
        <li><strong>Git:</strong> a program that keeps a history of a project&apos;s files, so you can see what changed, when, and undo it.</li>
        <li><strong>Repository (repo):</strong> a folder that Git is tracking, plus that history. Git keeps the history in a hidden folder called <code>.git</code> inside it.</li>
        <li><strong>Commit:</strong> one saved snapshot in the history, with a short message saying what changed. Saving a file in your editor is not the same as committing it: until you commit, the change is not in the project&apos;s history.</li>
        <li><strong>Staging area:</strong> a waiting area for your next commit. You choose what goes in, then commit it.</li>
        <li><strong>Branch:</strong> a named line of history. In this drill it is called <code>main</code>.</li>
        <li><strong>Diff:</strong> Git&apos;s list of what changed, line by line. A line starting with <code>-</code> is the old version; <code>+</code> is the new version.</li>
        <li><strong>Hunk:</strong> one block of changes in a diff. Each hunk starts with a line beginning <code>@@</code>. Changes far apart in a file get separate hunks.</li>
      </ul>
      <p>
        The whole drill is about the three places a change can be. If this picture is new,{" "}
        <Link href="/learn/how-git-works">How Git works</Link> explains it in 8 minutes.
      </p>
      <GitFlow />

      <h2>Before you start</h2>
      <p>
        <strong>Open a terminal.</strong> A terminal is a window where you type commands
        instead of clicking. On a Mac: press Cmd + Space, type <em>Terminal</em>, press
        Enter. On Windows: install Git for Windows from{" "}
        <a href="https://git-scm.com/downloads">git-scm.com/downloads</a>, then open the
        program it adds called <strong>Git Bash</strong>. On Linux: open Terminal.
      </p>
      <p>
        <strong>How to read this page.</strong> Each dark box with a &ldquo;Piece by
        piece&rdquo; list under it is a command: type it (or copy and paste it) and press
        Enter. A dark box without that list is <em>output</em>: what you should see. Do not
        type output. Text after a <code>#</code> in a box is my note, not part of the output.
        Commands also appear inside sentences, like <code>git status</code>: type those the
        same way.
      </p>
      <p>Check that Git is installed:</p>
      <Explain
        lines={["git --version", "git version 2.43.0"]}
        parts={[
          { code: "git", kind: "tool", says: "The Git program. Every Git command starts with it." },
          { code: "--version", kind: "flag", says: "Print which version is installed. Read only. Two dashes start a long option name." },
          { code: "git version 2.43.0", kind: "other", says: "What you should see. Your number can be different; anything from 2.23 up works. If it says command not found: on a Mac, macOS offers to install the command line developer tools, so click Install and try again; on Windows, install Git for Windows (above); on Linux, install the git package (on Ubuntu: sudo apt install git)." },
        ]}
        say="Git, which version are you?"
      />
      <p>
        <strong>Tell Git your name, once per computer.</strong> Every commit records who made
        it, and the setup script stops with <code>STOP: git user.name is not set</code> if
        you skip this. Used Git before? Then this is probably done already, and you can skip it:
      </p>
      <Explain
        lines={[
          'git config --global user.name "Your Name"',
          'git config --global user.email "you@example.com"',
        ]}
        parts={[
          { code: "git", kind: "tool", says: "The Git program." },
          { code: "config", kind: "act", says: "Change a Git setting." },
          { code: "--global", kind: "flag", says: "For every repo you use on this computer (your user account), not just one. It replaces any name or email you set before." },
          { code: "user.name / user.email", kind: "what", says: "Which settings: your name and email, written into each commit." },
          { code: '"Your Name"', kind: "val", says: "Replace with your own name, in quotes because it has a space. Replace you@example.com with your email; for practice, any email works." },
        ]}
        say="Git, for everything on this computer: my name is Your Name and my email is you@example.com."
      />

      <h2>1. Get the drill</h2>
      <p>Make a folder for the labs and go into it. Doing this first means every path on this page will match yours:</p>
      <Explain
        lines={["mkdir -p ~/git-lab && cd ~/git-lab"]}
        parts={[
          { code: "mkdir", kind: "tool", says: "Short for make directory: create a folder. Directory is another word for folder." },
          { code: "-p", kind: "flag", says: "Do not complain if the folder already exists." },
          { code: "~/git-lab", kind: "val", says: "Which folder. ~ means your home folder (on a Mac, /Users/your-name). So this is a folder called git-lab in your home folder." },
          { code: "&&", kind: "other", says: "Run the next command only if the first one worked." },
          { code: "cd ~/git-lab", kind: "tool", says: "cd is short for change directory: move into that folder." },
        ]}
        say="Make a git-lab folder in my home folder, then go into it."
      />
      <Explain
        lines={[
          `git clone ${repo}.git`,
          "Cloning into 'git-github-labs'...",
        ]}
        parts={[
          { code: "git", kind: "tool", says: "The Git program." },
          { code: "clone", kind: "act", says: "Download a copy of a repo, with its full history, into a new folder here." },
          { code: "https://github.com/…/git-github-labs.git", kind: "val", says: "Which repo: my public labs repo on GitHub (a website that hosts Git repos). Copy the full address from the box above. No GitHub account needed." },
          { code: "Cloning into…", kind: "other", says: "What you should see. It makes a folder called git-github-labs." },
        ]}
        say="Git, download my labs repo into this folder."
      />
      <Explain
        lines={[
          "cd git-github-labs/part1/G1-split-the-commit",
          "bash setup.sh",
        ]}
        parts={[
          { code: "cd", kind: "tool", says: "Move into a folder." },
          { code: "git-github-labs/part1/G1-split-the-commit", kind: "val", says: "The folder for drill G1. Each / goes one folder deeper: into git-github-labs, then part1, then G1-split-the-commit." },
          { code: "bash", kind: "tool", says: "Run a script: a text file full of commands that run one after another." },
          { code: "setup.sh", kind: "val", says: "The drill's setup script (.sh means a script file). It builds a separate practice repo for you to work in. It does not ask you anything." },
        ]}
        say="Go into the G1 drill folder and build my practice repo."
      />
      <p>You should see this (with your own name instead of <code>you</code>):</p>
      <Cmd lines={[
        "== Ready. Your drill folder is /Users/you/git-lab/part1/g1-a",
        "",
        "IMPORTANT: you are still in the labs folder. Before any git command, run:",
        "",
        "    cd /Users/you/git-lab/part1/g1-a",
        "...",
      ]} />
      <p>You now have two separate folders. Keep them apart in your head:</p>
      <Cmd lines={[
        ["~/git-lab/git-github-labs/", "the drills: instructions and scripts. Never edit here"],
        ["~/git-lab/part1/g1-a/", "your practice repo with menu.txt. You work here"],
      ]} />
      <p>Move into the practice repo and check where you are:</p>
      <Explain
        lines={["cd ~/git-lab/part1/g1-a", "pwd", "/Users/you/git-lab/part1/g1-a"]}
        parts={[
          { code: "cd ~/git-lab/part1/g1-a", kind: "tool", says: "Move into your practice repo. This full path works from any folder." },
          { code: "pwd", kind: "tool", says: "Short for print working directory: show which folder you are in. Read only: it changes nothing." },
          { code: "/Users/you/git-lab/part1/g1-a", kind: "other", says: "What you should see. The start depends on your computer; the end must be git-lab/part1/g1-a. If not, run the cd line again." },
        ]}
        say="Take me to my practice repo, then tell me where I am."
      />

      <h2>2. Look before you touch</h2>
      <Explain
        lines={["git status"]}
        parts={[
          { code: "git", kind: "tool", says: "The Git program." },
          { code: "status", kind: "act", says: "Tell me which branch I am on and which files have changed. Read only. Run it whenever you are unsure." },
        ]}
        say="Git, what is going on in this repo?"
      />
      <Cmd lines={[
        "On branch main",
        "Changes not staged for commit:",
        "  (use \"git add <file>...\" to update what will be committed)",
        "  (use \"git restore <file>...\" to discard changes in working directory)",
        "\tmodified:   menu.txt",
      ]} />
      <p><code>modified: menu.txt</code> under <em>not staged</em> means: the file changed, and none of it is in the staging area yet. Now see exactly what changed:</p>
      <Explain
        lines={["git diff"]}
        parts={[
          { code: "git", kind: "tool", says: "The Git program." },
          { code: "diff", kind: "act", says: "Show changes in your files that are not staged yet (top two boxes in the diagram). Read only." },
        ]}
        say="Git, show me what changed in my files."
      />
      <p>
        If the output is long, Git shows it one screen at a time and the bottom line shows{" "}
        <code>:</code> or <code>(END)</code>. Press the space bar for more, and press{" "}
        <strong>q</strong> to get back to typing. Guess first: how many hunks (blocks
        starting <code>@@</code>)? Then look:
      </p>
      <Cmd lines={[
        ["@@ -4,7 +4,7 @@ Corner Cafe menu", "hunk 1 starts. Ignore the numbers"],
        ["-Latte .......... 4.25", "old line"],
        ["+Latte .......... 4.50", "new line"],
        ["@@ -12,6 +12,7 @@ Bakery", "hunk 2"],
        ["+DEBUG: are the dots lined up?", "the test line"],
        ["@@ -20,6 +21,7 @@ Cold drinks", "hunk 3"],
        ["+Iced tea ....... 3.50", "new line"],
      ]} />
      <p>
        Three hunks: one per change. (This is shortened: the real output also shows a few
        unchanged lines around each change, starting with a space.)
      </p>

      <h2>3. Save only the latte price</h2>
      <Explain
        lines={["git add -p"]}
        parts={[
          { code: "git", kind: "tool", says: "The Git program." },
          { code: "add", kind: "act", says: "Copy changes into the staging area." },
          { code: "-p", kind: "flag", says: "Short for --patch (patch is an old word for a set of changes). Instead of the whole file, Git shows you one hunk at a time and asks whether to stage it." },
        ]}
        say="Git, show me each change and let me choose which ones go in the next commit."
      />
      <p>Git shows hunk 1 and waits. Type the letter, then press Enter. This is the whole session:</p>
      <Cmd lines={[
        "-Latte .......... 4.25",
        "+Latte .......... 4.50",
        ["(1/3) Stage this hunk [y,n,q,a,d,j,J,g,/,e,?]? y", "you type y, Enter"],
        "+DEBUG: are the dots lined up?",
        ["(2/3) Stage this hunk [y,n,q,a,d,K,j,J,g,/,e,?]? n", "you type n, Enter"],
        "+Iced tea ....... 3.50",
        ["(3/3) Stage this hunk [y,n,q,a,d,K,g,/,e,?]? n", "you type n, Enter"],
      ]} />
      <p>
        <code>(1/3)</code> means hunk 1 of 3. You only need <strong>y</strong> (yes, stage
        it), <strong>n</strong> (no, skip it) and <strong>q</strong> (quit; anything you
        already said yes to stays staged). <strong>?</strong> explains the other letters.
        After the last hunk you get your normal prompt back: the line where you type the next command.
      </p>
      <p><strong>Check before you commit.</strong> This is the habit the drill is about:</p>
      <Explain
        lines={["git diff --staged"]}
        parts={[
          { code: "git diff", kind: "act", says: "Show changes. Read only." },
          { code: "--staged", kind: "flag", says: "Compare the staging area with the last commit (bottom two boxes in the diagram): the changes your next commit will make." },
        ]}
        say="Git, show me what my next commit will hold."
      />
      <Cmd lines={[
        "-Latte .......... 4.25",
        "+Latte .......... 4.50",
      ]} />
      <p>Only the latte. Plain <code>git diff</code> should now show the other two hunks. Commit:</p>
      <Explain
        lines={[
          'git commit -m "fix: raise latte price to 4.50"',
          "[main c698744] fix: raise latte price to 4.50",
          " 1 file changed, 1 insertion(+), 1 deletion(-)",
        ]}
        parts={[
          { code: "git", kind: "tool", says: "The Git program." },
          { code: "commit", kind: "act", says: "Save everything in the staging area as a new snapshot in the history." },
          { code: "-m", kind: "flag", says: "Short for --message: the note that says what this commit does." },
          { code: '"fix: raise latte price to 4.50"', kind: "val", says: "Your message, in quotes so it stays one piece. fix: is a common habit for corrections (feat: for new things). Say what changed: a message like wip (work in progress) or update tells your team nothing." },
          { code: "[main c698744]", kind: "other", says: "The output: the branch (main) and the new commit's short ID. Your ID will be different." },
        ]}
        say="Git, save what I staged, with the note: raise latte price to 4.50."
      />

      <h2>4. The iced tea, and the phone call</h2>
      <p>Run <code>git add -p</code> again. Only two hunks are left: answer <strong>n</strong> for the DEBUG line and <strong>y</strong> for iced tea.</p>
      <p>Now the manager calls: iced tea is <strong>3.75</strong>, not 3.50. Open the file in nano, a simple text editor that runs inside the terminal:</p>
      <Explain
        lines={["nano menu.txt"]}
        parts={[
          { code: "nano", kind: "tool", says: "A small text editor that opens inside the terminal. It comes with Mac, Linux and Git Bash." },
          { code: "menu.txt", kind: "val", says: "The file to open." },
        ]}
        say="Open menu.txt so I can edit it."
      />
      <p>
        Use the arrow keys to move to the end of <code>Iced tea ....... 3.50</code>, press
        Backspace four times to delete <code>3.50</code>, and type <code>3.75</code>. Then
        press <strong>Ctrl + O</strong> and <strong>Enter</strong> to save, and{" "}
        <strong>Ctrl + X</strong> to close. Ctrl means the Control key, also on a Mac (not
        Cmd). If you see <code>nano: command not found</code>, open <code>menu.txt</code> in
        a code editor such as VS Code instead. Do not use Word: it adds hidden formatting.
      </p>
      <p>
        <strong>Guess first:</strong> if you commit right now, will the commit say 3.50 or
        3.75? Write your guess down. Then run <code>git diff --staged</code>, and then{" "}
        <code>git diff</code>, and compare the iced tea lines.
      </p>
      <details className="answer">
        <summary>Show the answer</summary>
        <p style={{ marginTop: "0.8rem" }}>It would say <strong>3.50</strong>. This is what the two commands showed:</p>
        <Cmd lines={[
          ["git diff --staged", "the staging area still has:"],
          "+Iced tea ....... 3.50",
          ["git diff", "your file has moved on:"],
          "+DEBUG: are the dots lined up?",
          "-Iced tea ....... 3.50",
          "+Iced tea ....... 3.75",
        ]} />
        <p>
          <code>git add</code> copies the line <em>as it was at that moment</em>. Editing the
          file afterwards does not change the staged copy. <code>git status</code> even lists{" "}
          <code>menu.txt</code> twice: once under <em>to be committed</em>, once under{" "}
          <em>not staged</em>.
        </p>
      </details>
      <p>
        So stage again: <code>git add -p</code>, <strong>n</strong> for DEBUG,{" "}
        <strong>y</strong> for the hunk that changes 3.50 to 3.75. Run{" "}
        <code>git diff --staged</code>: it should now show <code>+Iced tea ....... 3.75</code>.
        Then commit with a message that says what changed, for example{" "}
        <code>git commit -m &quot;feat: add iced tea to cold drinks&quot;</code>.
      </p>

      <h2>5. Throw away the test line</h2>
      <p>Run <code>git diff</code>. Only one change should be left:</p>
      <Cmd lines={["+DEBUG: are the dots lined up?"]} />
      <p>
        If anything else shows, stop: do not run the next command. Run <code>git status</code>,
        check the table at the bottom, and only continue when the DEBUG line is the only change.
        Then:
      </p>
      <Explain
        lines={["git restore menu.txt"]}
        parts={[
          { code: "git", kind: "tool", says: "The Git program." },
          { code: "restore", kind: "act", says: "Make the file match the staging area again (top arrow in reverse). Any change that is only in your file is deleted, and Git usually cannot bring it back. That is why you looked first." },
          { code: "menu.txt", kind: "val", says: "Which file." },
        ]}
        say="Git, throw away the unstaged changes in menu.txt."
      />
      <p>Now <code>git status</code> should end with <code>nothing to commit, working tree clean</code>: nothing left to commit or throw away.</p>

      <h2>6. Check your work</h2>
      <p>The checker lives in the drills folder, so use its full path. You can run it from anywhere:</p>
      <Explain
        lines={["bash ~/git-lab/git-github-labs/part1/G1-split-the-commit/check.sh"]}
        parts={[
          { code: "bash", kind: "tool", says: "Run a script." },
          { code: "~/git-lab/git-github-labs/…/check.sh", kind: "val", says: "The drill's checker. It reads your practice repo and prints PASS or FAIL for each line of the ticket, with a hint for each FAIL. Read only: it never changes your work." },
        ]}
        say="Check my drill."
      />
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
      <p>Any <code>FAIL</code> line comes with a hint under it. Fix that one thing and run the checker again.</p>

      <h2>If something goes wrong</h2>
      <div className="tbl"><table>
        <thead><tr><th>You see</th><th>Do this</th></tr></thead>
        <tbody>
          <tr><td>The screen ends in <code>:</code> or <code>(END)</code></td><td>Press q.</td></tr>
          <tr><td><code>STOP: git user.name is not set</code></td><td>Run the two <code>git config</code> lines from &ldquo;Before you start&rdquo;, then <code>bash setup.sh</code> again.</td></tr>
          <tr><td><code>fatal: not a git repository</code></td><td>You are in the wrong folder. Run <code>cd ~/git-lab/part1/g1-a</code>.</td></tr>
          <tr><td><code>fatal: destination path &apos;git-github-labs&apos; already exists</code></td><td>You cloned it before. Skip the clone and carry on with the <code>cd</code> line.</td></tr>
          <tr><td>You said y to the wrong hunk</td><td>Unstage it with the command below, from your practice repo (<code>cd ~/git-lab/part1/g1-a</code> first). Your edits stay in the file. Then run <code>git add -p</code> again.</td></tr>
          <tr><td>A <code>FAIL</code> line from the checker</td><td>Read the hint under it. Example: <code>FAIL Working tree is clean</code> with the hint <code>If only the DEBUG line is left: git restore menu.txt</code> means step 5 is not done yet.</td></tr>
          <tr><td>You committed the wrong thing, or it is a mess</td><td>Start over (below). That is what a practice repo is for.</td></tr>
        </tbody>
      </table></div>
      <Explain
        lines={["git restore --staged menu.txt"]}
        parts={[
          { code: "git restore", kind: "act", says: "Put something back." },
          { code: "--staged", kind: "flag", says: "Only the staging area: take the file's changes out of the next commit. Your file is not touched, so nothing is lost." },
          { code: "menu.txt", kind: "val", says: "Which file." },
        ]}
        say="Git, unstage menu.txt but keep my edits."
      />
      <Explain
        lines={[
          "bash ~/git-lab/git-github-labs/part1/G1-split-the-commit/reset.sh",
          "This deletes the folder /Users/you/git-lab/part1/g1-a and everything in it. It cannot be undone.",
          "Type yes to continue:",
        ]}
        parts={[
          { code: "bash …/reset.sh", kind: "tool", says: "Run the drill's reset script. It deletes only the practice repo, after you type yes. Anything else you type cancels it." },
        ]}
        say="Delete my practice repo so I can start the drill again."
      />
      <p>
        Then build a fresh copy and go back into it:{" "}
        <code>cd ~/git-lab/git-github-labs/part1/G1-split-the-commit &amp;&amp; bash setup.sh</code>,
        then <code>cd ~/git-lab/part1/g1-a</code>.
      </p>

      <h2>Three more free drills</h2>
      <ul>
        <li><a href={`${repo}/tree/main/part1/G2-teammate-conflict`}>G2: Your teammate pushed first</a>: a real merge conflict, and fixing it.</li>
        <li><a href={`${repo}/tree/main/part1/G3-clean-up-before-review`}>G3: Clean up before review</a>: turn five messy commits into two clean ones.</li>
        <li><a href={`${repo}/tree/main/part1/G4-wrong-branch-urgent-fix`}>G4: Wrong branch, urgent fix</a>: move work off the wrong branch without losing it.</li>
      </ul>
      <p>
        Each drill has a second version to try a few days later without notes: run{" "}
        <code>bash setup.sh b</code> instead. The <code>b</code> picks version b: a different
        file with different changes, so you cannot just repeat your answers. Hit an error?{" "}
        <Link href="/learn/git-errors">Git error messages and how to fix them</Link>.
      </p>
      <p className="note">
        Every command and every line of output on this page comes from running drill G1 with
        Git 2.43.0 on 2 December 2026. Your commit IDs will be different.
      </p>
    </Article>
  );
}
