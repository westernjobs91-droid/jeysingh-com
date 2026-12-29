// "Other errors you might hit": links the Git error guides to each other.
// Add new error guides to the list; the current page leaves itself out.
import Link from "next/link";

const guides = [
  { slug: "git-not-a-git-repository", error: "fatal: not a git repository", means: "Your terminal is in the wrong folder." },
  { slug: "git-push-rejected-fetch-first", error: "! [rejected] main -> main (fetch first)", means: "git push rejected because GitHub has commits you don't." },
  { slug: "git-permission-denied-publickey", error: "Permission denied (publickey)", means: "GitHub can't tell who you are over SSH." },
  { slug: "git-permission-denied-403", error: "Permission to OWNER/REPO.git denied (403)", means: "git push permission denied: signed in as the wrong account, or no write access." },
  { slug: "git-head-detached", error: "HEAD detached at abc1234", means: "You are on a commit, not a branch." },
];

export default function ErrorGuides({ current }: { current: string }) {
  return (
    <>
      <h2>Other Git errors you might hit</h2>
      <ul>
        {guides.filter(g => g.slug !== current).map(g => (
          <li key={g.slug}>
            <Link href={`/learn/${g.slug}`}><code>{g.error}</code></Link>: {g.means}
          </li>
        ))}
      </ul>
      <p>
        Not on the list? See <Link href="/learn/git-errors">all common Git error messages in one place</Link>.
      </p>
    </>
  );
}
