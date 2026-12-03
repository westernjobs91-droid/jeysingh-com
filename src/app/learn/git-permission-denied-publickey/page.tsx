import Link from "next/link";
import Article, { articleMetadata } from "@/components/Article";
import ErrorGuides from "@/components/ErrorGuides";
import Cmd from "@/components/Cmd";
import Explain from "@/components/Explain";

const slug = "git-permission-denied-publickey";
export const metadata = articleMetadata(slug);

export default function Page() {
  return (
    <Article
      slug={slug}
      lede="GitHub could not match an SSH key on your computer to your account. Your repo and your work are fine. Find the one missing piece, fix it, and test."
    >
      <h2 style={{ marginTop: 0 }}>The error</h2>
      <p>You run <code>git push</code>, <code>git pull</code> or <code>git clone</code> and see this:</p>
      <Cmd lines={[
        "git@github.com: Permission denied (publickey).",
        "fatal: Could not read from remote repository.",
        "",
        "Please make sure you have the correct access rights",
        "and the repository exists.",
      ]} />
      <p>
        The first line comes from SSH. The last three come from Git, which only knows the
        connection failed.
      </p>

      <h2>A few words first</h2>
      <ul>
        <li><strong>SSH</strong> is a secure way for your computer to talk to another computer. Git uses it when your repo address starts with <code>git@github.com:</code>.</li>
        <li><strong>An SSH key</strong> is a pair of files. The <strong>private key</strong> (for example <code>id_ed25519</code>) stays on your laptop and is never shared. The <strong>public key</strong> (the same name ending in <code>.pub</code>) goes to GitHub.</li>
        <li><strong>The SSH agent</strong> is a small helper program that holds your keys in memory and offers them when you connect.</li>
        <li><strong>Fingerprint:</strong> a short code that identifies one key, like <code>SHA256:...</code>. GitHub shows the same code next to each key you added.</li>
      </ul>
      <p>
        &ldquo;Permission denied (publickey)&rdquo; means your computer offered no key, or offered a key
        GitHub has never seen. It is a sign-in problem, not a problem with your code.
      </p>

      <h2>Check first (these commands change nothing)</h2>
      <Explain
        lines={[
          "git remote -v",
          "origin\tgit@github.com:you/shop-app.git (fetch)",
          "origin\tgit@github.com:you/shop-app.git (push)",
        ]}
        parts={[
          { code: "git", kind: "tool", says: "The Git program." },
          { code: "remote", kind: "what", says: "Your saved links to the copy of this repo on GitHub." },
          { code: "-v", kind: "flag", says: "Short for --verbose: show each address. Read only." },
          { code: "git@github.com:…", kind: "other", says: "An address starting git@github.com: means Git connects with SSH, so it needs a key. One starting https:// would not use SSH at all." },
        ]}
        say="Git, which address am I pushing to?"
      />
      <Explain
        lines={["ls ~/.ssh", "id_ed25519  id_ed25519.pub"]}
        parts={[
          { code: "ls", kind: "tool", says: "Short for list: show the files in a folder. Read only." },
          { code: "~/.ssh", kind: "val", says: "The hidden .ssh folder in your home folder (~), where SSH keeps keys." },
          { code: "id_ed25519  id_ed25519.pub", kind: "other", says: "A key pair exists. If you see No such file or directory, or no id_ files, you have no key yet: skip to the fix." },
        ]}
        say="Show me the files in my SSH folder."
      />
      <Explain
        lines={["ssh-add -l -E sha256", "256 SHA256:... you@example.com (ED25519)"]}
        parts={[
          { code: "ssh-add", kind: "tool", says: "The tool that talks to the SSH agent." },
          { code: "-l", kind: "flag", says: "Short for list: which keys is the agent holding? Read only." },
          { code: "-E sha256", kind: "flag", says: "Show the fingerprints in SHA256 format, the same format GitHub shows." },
          { code: "256 SHA256:…", kind: "other", says: "The agent is offering one key. Instead you may see The agent has no identities. (agent running, no key loaded) or Could not open a connection to your authentication agent. (agent not running)." },
        ]}
        say="SSH agent, which keys are you offering?"
      />
      <Explain
        lines={["ssh -T git@github.com"]}
        parts={[
          { code: "ssh", kind: "tool", says: "Connect to another computer over SSH." },
          { code: "-T", kind: "flag", says: "Do not open a command line on the other side: just test the sign-in." },
          { code: "git@github.com", kind: "val", says: "Who to connect as (always the user git) and where (github.com)." },
        ]}
        say="SSH, try signing in to GitHub with my key and tell me if it works."
      />
      <p>If it works, GitHub greets you by name (shown further down). If not, you get the same <code>Permission denied (publickey)</code>.</p>

      <h2>Find your cause</h2>
      <div className="tbl"><table>
        <thead><tr><th>You find</th><th>Fix</th></tr></thead>
        <tbody>
          <tr><td>No key files in <code>~/.ssh</code></td><td>Create a key and add it to GitHub (next section).</td></tr>
          <tr><td>Key files exist, but the agent has no identities, or could not be reached</td><td>Start the agent and load the key (below).</td></tr>
          <tr><td>The agent has a key, but GitHub still says no</td><td>On GitHub, open <strong>Settings &gt; SSH and GPG keys</strong> and compare fingerprints. Add the missing key.</td></tr>
          <tr><td>You ran <code>sudo git push</code></td><td>Drop <code>sudo</code>. It runs as another user, who has none of your keys.</td></tr>
          <tr><td>The address is <code>yourname@github.com:...</code></td><td>Always connect as the user <code>git</code>: <code>git@github.com:...</code>.</td></tr>
          <tr><td>A company account with single sign-on (SSO)</td><td>Next to the key on GitHub, click <strong>Configure SSO</strong>, then <strong>Authorize</strong>.</td></tr>
        </tbody>
      </table></div>

      <h3>Start the agent and load your key</h3>
      <Explain
        lines={['eval "$(ssh-agent -s)"', "Agent pid 781"]}
        parts={[
          { code: "ssh-agent -s", kind: "tool", says: "Start the SSH agent. -s makes it print its settings as shell commands." },
          { code: '"$( … )"', kind: "other", says: "Run the command inside and use what it prints, kept together by the quotes." },
          { code: "eval", kind: "tool", says: "Run those printed settings in this terminal, so ssh-add can find the agent." },
          { code: "Agent pid 781", kind: "other", says: "The agent is running (pid is its process number; yours will differ)." },
        ]}
        say="Start the SSH agent and connect this terminal to it."
      />
      <Explain
        lines={["ssh-add ~/.ssh/id_ed25519", "Identity added: /Users/you/.ssh/id_ed25519 (you@example.com)"]}
        parts={[
          { code: "ssh-add", kind: "tool", says: "Give a key to the agent." },
          { code: "~/.ssh/id_ed25519", kind: "val", says: "The private key file (no .pub). It asks for the passphrase if the key has one." },
        ]}
        say="SSH agent, hold my key and offer it when I connect."
      />

      <h2>The fix: add a key to GitHub</h2>
      <p>This is the most common case: a new laptop, or a key that was never added. Make a key:</p>
      <Explain
        lines={['ssh-keygen -t ed25519 -C "you@example.com"']}
        parts={[
          { code: "ssh-keygen", kind: "tool", says: "Make a new SSH key pair." },
          { code: "-t ed25519", kind: "flag", says: "Short for --type: the kind of key. ed25519 is the modern one GitHub recommends." },
          { code: '-C "you@example.com"', kind: "flag", says: "C is for comment: a label inside the key so you can tell keys apart. Your email is the usual choice." },
        ]}
        say="Make me a new ed25519 key, labelled with my email."
      />
      <p>It asks three questions. Press Enter for the default file, then type a passphrase twice:</p>
      <Cmd lines={[
        "Generating public/private ed25519 key pair.",
        "Enter file in which to save the key (/Users/you/.ssh/id_ed25519):",
        "Enter passphrase (empty for no passphrase):",
        "Enter same passphrase again:",
        "Your identification has been saved in /Users/you/.ssh/id_ed25519",
        "Your public key has been saved in /Users/you/.ssh/id_ed25519.pub",
      ]} />
      <p>
        A <strong>passphrase</strong> is a password for the private key, in case the laptop is
        stolen. Nothing appears on screen while you type it; that is normal. Now print the{" "}
        <strong>public</strong> key so you can copy it:
      </p>
      <Explain
        lines={["cat ~/.ssh/id_ed25519.pub", "ssh-ed25519 AAAAC3NzaC1l... you@example.com"]}
        parts={[
          { code: "cat", kind: "tool", says: "Print a file's contents. Read only." },
          { code: "~/.ssh/id_ed25519.pub", kind: "val", says: "The public key: the file ending in .pub. Copy the whole line it prints." },
        ]}
        say="Show me my public key so I can copy it."
      />
      <p>
        On GitHub: your photo (top right) &gt; <strong>Settings</strong> &gt;{" "}
        <strong>SSH and GPG keys</strong> &gt; <strong>New SSH key</strong>. Paste the line, give
        it a name like &ldquo;work laptop&rdquo;, and save. Then run <code>ssh -T git@github.com</code>{" "}
        again. When it works, GitHub replies:
      </p>
      <Cmd lines={["Hi USERNAME! You've successfully authenticated, but GitHub does not provide shell access."]} />
      <p>
        The first time, SSH asks if you trust <code>github.com</code> and shows a fingerprint. Compare
        it with GitHub&apos;s published fingerprints, then type <code>yes</code>. It only asks once.
        Now run your <code>git push</code> again.
      </p>

      <div className="callout warn">
        <p>
          <strong>Only share the file ending in <code>.pub</code>.</strong> Anyone with your private key
          can push as you. Never paste it into GitHub, a chat or a ticket.
        </p>
      </div>

      <h2>No time? Switch to HTTPS</h2>
      <p>
        HTTPS is the other way to connect, and it works on networks that block SSH. Change the
        repo&apos;s address:
      </p>
      <Explain
        lines={["git remote set-url origin https://github.com/you/shop-app.git"]}
        parts={[
          { code: "git remote", kind: "what", says: "Your saved links to GitHub." },
          { code: "set-url", kind: "act", says: "Change the address of an existing link." },
          { code: "origin", kind: "val", says: "Which link: origin, the usual nickname for your GitHub copy." },
          { code: "https://github.com/you/shop-app.git", kind: "val", says: "The new address: the same repo, but over HTTPS. Use your own user and repo name." },
        ]}
        say="Git, point origin at the HTTPS address instead."
      />
      <p>Then let the GitHub CLI, <code>gh</code>, handle the sign-in:</p>
      <Explain
        lines={["gh auth login", "gh auth setup-git"]}
        parts={[
          { code: "gh", kind: "tool", says: "The GitHub CLI: GitHub's own command-line program (install it from cli.github.com)." },
          { code: "auth login", kind: "act", says: "Sign in to GitHub. It asks a few questions: choose GitHub.com, HTTPS, and log in with a web browser." },
          { code: "auth setup-git", kind: "act", says: "Tell Git to ask gh for your login from now on, so pushes over HTTPS just work." },
        ]}
        say="GitHub CLI, sign me in, then hand my login to Git."
      />
      <p>
        GitHub does not accept your account password for Git. Use SSH, a <code>gh</code> login or a
        personal access token.
      </p>

      <h2>git clone permission denied (publickey)</h2>
      <p>
        Cloning shows the same error when you copy the SSH address (<code>git@github.com:you/repo.git</code>)
        on a computer that has no key on GitHub yet. Either do the fix above and clone again, or
        clone with the HTTPS address instead:
      </p>
      <Explain
        lines={["git clone https://github.com/you/repo.git"]}
        parts={[
          { code: "git clone", kind: "act", says: "Download a copy of a repo, with its history, into a new folder." },
          { code: "https://github.com/you/repo.git", kind: "val", says: "The HTTPS address, from the green Code button on GitHub, HTTPS tab." },
        ]}
        say="Git, download this repo over HTTPS."
      />

      <h2>Related errors</h2>
      <p>
        If GitHub knows who you are but still says no, you get{" "}
        <code>Permission to OWNER/REPO.git denied to USER</code> or a <code>403</code> instead. If the
        push reaches GitHub and is <code>rejected (fetch first)</code>, read{" "}
        <Link href="/learn/git-push-rejected-fetch-first">Fix &ldquo;git push rejected (fetch first)&rdquo;</Link>.
        Studying for the GitHub Foundations exam? See the{" "}
        <Link href="/learn/gh-900-study-plan">GH-900 study plan</Link>.
      </p>
      <ErrorGuides current={slug} />
      <p className="note">
        GitHub steps and messages checked on docs.github.com on 17 November 2026. The Git,{" "}
        <code>ssh-add</code>, <code>ssh-agent</code> and <code>ssh-keygen</code> output was
        reproduced with Git 2.43.0 and OpenSSH 9.6 on 2 December 2026.
      </p>
    </Article>
  );
}
