import Link from "next/link";
import Article, { articleMetadata } from "@/components/Article";
import ErrorGuides from "@/components/ErrorGuides";
import Cmd from "@/components/Cmd";
import Explain from "@/components/Explain";

const slug = "git-permission-denied-403";
export const metadata = articleMetadata(slug);

export default function Page() {
  return (
    <Article
      slug={slug}
      lede="GitHub knows who you are. It just will not let that account write to this repo. The fix is about your sign-in, not your code: no reset, no force push, no new clone."
    >
      <h2 style={{ marginTop: 0 }}>The error</h2>
      <p>You run <code>git push</code> and see this:</p>
      <Cmd lines={[
        "remote: Permission to acme/shop-app.git denied to jey-personal.",
        "fatal: unable to access 'https://github.com/acme/shop-app.git/': The requested URL returned error: 403",
      ]} />
      <p>
        Read it slowly. <code>acme/shop-app</code> is the repo (owner, then name).{" "}
        <code>jey-personal</code> is the GitHub account Git signed in with. <strong>403</strong> is
        the web&apos;s code for &ldquo;I know who you are, and the answer is no.&rdquo;
      </p>

      <h2>A few words first</h2>
      <ul>
        <li><strong>A remote</strong> is the address of the copy of your repo on GitHub. It is usually called <code>origin</code>.</li>
        <li><strong>HTTPS</strong> is one of the two ways Git talks to GitHub. Your remote starts with <code>https://github.com/</code>. The other way is SSH (<code>git@github.com:</code>).</li>
        <li><strong>A credential helper</strong> is a small program that stores your GitHub login and hands it to Git, so you do not type it every time. On a Mac this is often the Keychain. It can also be the GitHub CLI, <code>gh</code>.</li>
        <li><strong>Write access</strong> means an account is allowed to push to a repo, not only read it.</li>
      </ul>
      <p>
        This is different from <code>Permission denied (publickey)</code>, where GitHub could not
        tell who you are at all. That one has its own guide:{" "}
        <Link href="/learn/git-permission-denied-publickey">Fix &ldquo;Permission denied (publickey)&rdquo;</Link>.
      </p>

      <h2>Check first (these commands change nothing)</h2>
      <Explain
        lines={[
          "git remote -v",
          "origin\thttps://github.com/acme/shop-app.git (fetch)",
          "origin\thttps://github.com/acme/shop-app.git (push)",
        ]}
        parts={[
          { code: "git", kind: "tool", says: "The Git program." },
          { code: "remote", kind: "what", says: "Your saved links to the copy of this repo on GitHub." },
          { code: "-v", kind: "flag", says: "Short for --verbose: show each address. Read only." },
          { code: "acme/shop-app", kind: "other", says: "The repo you are pushing to: owner acme, repo shop-app. Make sure this is the one you meant." },
        ]}
        say="Git, which repo am I pushing to?"
      />
      <Explain
        lines={["gh auth status"]}
        parts={[
          { code: "gh", kind: "tool", says: "The GitHub CLI: GitHub's own command-line program." },
          { code: "auth", kind: "what", says: "Your GitHub sign-ins." },
          { code: "status", kind: "act", says: "List every account gh is signed in to, and which one is active. Read only." },
        ]}
        say="GitHub CLI, which accounts am I signed in to, and which one is in use?"
      />
      <p>With two accounts, it lists both and marks the one in use:</p>
      <Cmd lines={[
        "github.com",
        "  ✓ Logged in to github.com account jey-personal (...)",
        "  - Active account: true",
        "  ...",
        "  ✓ Logged in to github.com account jey-work (...)",
        "  - Active account: false",
      ]} />
      <p>If you do not use <code>gh</code>, find out what stores your login instead:</p>
      <Explain
        lines={[
          "git config --show-origin --get-all credential.helper",
          "file:/Users/you/.gitconfig\tosxkeychain",
        ]}
        parts={[
          { code: "git config", kind: "act", says: "Read or change Git settings. Here it only reads." },
          { code: "--show-origin", kind: "flag", says: "Also show which settings file each value comes from." },
          { code: "--get-all", kind: "flag", says: "Show every value for this setting, not just the last one." },
          { code: "credential.helper", kind: "what", says: "The setting that names your credential helper." },
          { code: "osxkeychain", kind: "other", says: "The output: the Mac Keychain holds your GitHub login. If it prints nothing, gh may be handling it; gh auth status tells you." },
        ]}
        say="Git, which helper stores my GitHub login, and where is that set?"
      />

      <h2>Find your cause</h2>
      <div className="tbl"><table>
        <thead><tr><th>You find</th><th>It means</th><th>Fix</th></tr></thead>
        <tbody>
          <tr><td>The account in the error is not the one you meant (personal instead of work)</td><td>Git signed in as the wrong account</td><td>Switch account (next section).</td></tr>
          <tr><td>The account is right, but the owner never gave it access (check with them, or look for a pending invitation in your email)</td><td>That account has no write access</td><td>Ask the owner to add you, or fork and open a pull request.</td></tr>
          <tr><td>The remote has a typo or points to someone else&apos;s repo</td><td>You are pushing to the wrong place</td><td><code>git remote set-url origin</code> with the right address.</td></tr>
          <tr><td>You push with a personal access token (a long password-like code you made on GitHub)</td><td>The token cannot write to this repo, or it expired</td><td>Make a new fine-grained token with write access to this repo, and an expiry date.</td></tr>
        </tbody>
      </table></div>

      <h2>The fix: sign in as the right account</h2>
      <p>If <code>gh</code> holds your login, switch the active account, then tell Git to ask <code>gh</code>:</p>
      <Explain
        lines={["gh auth switch", "✓ Switched active account for github.com to jey-work"]}
        parts={[
          { code: "gh auth", kind: "what", says: "Your GitHub sign-ins in the GitHub CLI." },
          { code: "switch", kind: "act", says: "Make a different signed-in account the active one. With two accounts, it flips to the other one." },
          { code: "✓ Switched…", kind: "other", says: "The output: jey-work is now the account gh uses." },
        ]}
        say="GitHub CLI, use my other account from now on."
      />
      <Explain
        lines={["gh auth setup-git"]}
        parts={[
          { code: "gh auth", kind: "what", says: "Your GitHub sign-ins." },
          { code: "setup-git", kind: "act", says: "Tell Git to ask gh for the login when it talks to GitHub, so Git uses the account you just switched to. Prints nothing when it works." },
        ]}
        say="GitHub CLI, be the one that gives Git my login."
      />
      <p>Then run <code>git push</code> again.</p>
      <p>
        With more than two accounts, name the one you want:{" "}
        <code>gh auth switch --user jey-work</code>.
      </p>
      <p>
        If the Mac Keychain holds the old login instead, erase it. Type the first line and press
        Return. Nothing happens on screen: Git is waiting. Type the next two lines, then press
        Return on an empty line. Nothing prints when it works. Your next push asks you to sign in
        again.
      </p>
      <Explain
        lines={[
          "git credential-osxkeychain erase",
          "host=github.com",
          "protocol=https",
        ]}
        parts={[
          { code: "git credential-osxkeychain", kind: "tool", says: "Git's helper that talks to the Mac Keychain." },
          { code: "erase", kind: "act", says: "Delete a saved login. It then waits for you to say which one." },
          { code: "host=github.com", kind: "val", says: "Which website: github.com." },
          { code: "protocol=https", kind: "val", says: "Which kind of connection: HTTPS. The empty line after it means: that is all, go." },
        ]}
        say="Mac Keychain, forget my saved GitHub login."
      />

      <h2>Two accounts on one laptop?</h2>
      <p>
        If you keep work and personal accounts, you can tie one repo to one account by putting the
        username in its address. Git then asks the helper for that user&apos;s login only:
      </p>
      <Explain
        lines={["git remote set-url origin https://jey-work@github.com/acme/shop-app.git"]}
        parts={[
          { code: "git remote", kind: "what", says: "Your saved links to GitHub." },
          { code: "set-url", kind: "act", says: "Change the address of an existing link." },
          { code: "origin", kind: "val", says: "Which link: origin, the usual nickname for the GitHub copy." },
          { code: "jey-work@", kind: "val", says: "The username, before the @. Git now asks for this account's login only." },
          { code: "github.com/acme/shop-app.git", kind: "val", says: "The same repo address as before." },
        ]}
        say="Git, for this repo, always sign in to GitHub as jey-work."
      />
      <p>Run <code>git remote -v</code> to check the new address.</p>

      <div className="callout warn">
        <p>
          <strong>Do not force push or reclone.</strong> The error happens before anything is sent.
          Your commits are safe on your laptop. Never paste a token into a chat, a ticket or a
          committed file.
        </p>
      </div>

      <h2>Using SSH?</h2>
      <p>
        Over SSH the message says the same thing, followed by{" "}
        <code>fatal: Could not read from remote repository.</code> It means the SSH key you used
        belongs to an account without access. GitHub&apos;s fix: the repo owner adds that account as
        a collaborator, or to a team with write access. Or add your key to the right account. If the
        push gets through but is <code>rejected (fetch first)</code>, read{" "}
        <Link href="/learn/git-push-rejected-fetch-first">Fix &ldquo;git push rejected (fetch first)&rdquo;</Link>.
      </p>
      <ErrorGuides current={slug} />
      <p className="note">
        GitHub steps checked on docs.github.com on 24 November 2026; command breakdowns added on 2 December 2026. The Git and <code>gh</code> output
        above was reproduced in a test repo with Git 2.43 and gh 2.89.
      </p>
    </Article>
  );
}
