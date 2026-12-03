import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Git and Azure glossary: plain-English definitions",
  description:
    "Plain-English definitions of the Git, GitHub and Azure words beginners trip over: commit, HEAD, origin, rebase, resource group, SKU, ZRS, NSG, SAS and more.",
  alternates: { canonical: "/learn/glossary" },
};

type Term = { term: string; def: string; more?: { href: string; label: string } };

const git: Term[] = [
  { term: "Branch", def: "A name that points at one commit, like a bookmark. When you commit on a branch, the bookmark moves forward to your new commit.", more: { href: "/learn/how-git-works", label: "How Git works" } },
  { term: "Clone", def: "Download a full copy of a repository, with its whole history, onto your computer." },
  { term: "Commit", def: "A saved snapshot of your project, with a message saying what changed. Every commit has an ID called a hash.", more: { href: "/learn/how-git-works", label: "How Git works" } },
  { term: "Credential helper", def: "The part of Git that remembers your GitHub sign-in for HTTPS, so you do not type it every time. It can remember the wrong account, which causes 403 errors.", more: { href: "/learn/git-permission-denied-403", label: "Fix git push Permission denied (403)" } },
  { term: "Detached HEAD", def: "HEAD points straight at a commit instead of at a branch. You can look around, but new commits have no branch following them.", more: { href: "/learn/git-head-detached", label: "Fix HEAD detached at" } },
  { term: "Diverged", def: "You and GitHub each have commits the other does not. Git will not push until you combine them.", more: { href: "/learn/git-push-rejected-fetch-first", label: "Fix git push rejected (fetch first)" } },
  { term: "Fast-forward", def: "A merge where the branch you are on has nothing new of its own, so Git simply moves it forward. No merge commit is made." },
  { term: "Fetch", def: "Download new commits from the remote without changing your files or your branches. Safe to run any time." },
  { term: "Fork", def: "Your own copy of someone else's repository on GitHub, still linked to the original so you can send changes back with a pull request.", more: { href: "/learn/gh-900-practice-questions", label: "GH-900 practice questions" } },
  { term: "GitHub CLI (gh)", def: "GitHub's own command-line program. It signs you in, opens pull requests and switches accounts from the terminal." },
  { term: "Hash", def: "The ID of a commit: a long string like 8eb9869c... Git usually shows only the first 7 characters." },
  { term: "HEAD", def: "Git's word for where you are right now. Normally it points at a branch, and the branch points at a commit.", more: { href: "/learn/how-git-works", label: "How Git works" } },
  { term: "Merge", def: "Combine the commits of another branch into the branch you are on." },
  { term: "Merge conflict", def: "Two branches changed the same lines, so Git cannot combine them on its own. You choose the right lines, then finish the merge.", more: { href: "/learn/git-errors", label: "Git error messages and how to fix them" } },
  { term: "origin", def: "The usual nickname for the remote copy of your repository, normally on GitHub." },
  { term: "origin/main", def: "Your computer's memory of where main was on GitHub the last time you fetched or pulled. It does not update on its own." },
  { term: "Pull", def: "Fetch from the remote, then combine those commits into your branch, by merging or rebasing." },
  { term: "Pull request", def: "A request on GitHub to merge one branch into another, where others can review the change first." },
  { term: "Push", def: "Upload your new commits to the remote, such as GitHub." },
  { term: "Rebase", def: "Replay your commits on top of another commit, one by one, so history stays one straight line." },
  { term: "Reflog", def: "Git's diary of every place HEAD has been on your computer. It is how you find commits you thought were lost.", more: { href: "/learn/git-reset-vs-revert-vs-restore", label: "git revert vs reset vs restore" } },
  { term: "Remote", def: "A copy of your repository somewhere else, usually on GitHub." },
  { term: "Repository (repo)", def: "One project tracked by Git: its files plus every commit." },
  { term: "SSH key", def: "A pair of files that proves who you are to GitHub without a password. The public half goes on GitHub, the private half never leaves your computer.", more: { href: "/learn/git-permission-denied-publickey", label: "Fix Permission denied (publickey)" } },
  { term: "Staging area", def: "The list of changes that will go into your next commit. git add puts a change there.", more: { href: "/learn/how-git-works", label: "How Git works" } },
  { term: "Stash", def: "Put unfinished changes aside so you can switch branches, then bring them back later with git stash pop." },
  { term: "Tag", def: "A name for one commit that never moves, usually a release like v1.2.0." },
  { term: "Working tree", def: "The files in your project folder as they are right now, including changes you have not staged." },
];

const azure: Term[] = [
  { term: "Action group", def: "A list of who to notify and how (email, SMS and more) when an Azure Monitor alert fires. Many alerts can share one.", more: { href: "/learn/az-104-practice-questions", label: "AZ-104 practice questions" } },
  { term: "Availability zone", def: "One or more datacenters inside an Azure region, with their own power, cooling and network. A region with zones has at least three.", more: { href: "/learn/azure-storage-redundancy", label: "Azure storage redundancy" } },
  { term: "Azure CLI", def: "Microsoft's command-line tool for Azure. Every command starts with az.", more: { href: "/learn/read-azure-cli", label: "How to read any Azure CLI command" } },
  { term: "Azure Cloud Shell", def: "A terminal inside the Azure portal, opened with the >_ button. It already has the Azure CLI and is already signed in." },
  { term: "Azure Policy", def: "Rules about what resources must look like, such as \"every resource needs a CostCenter tag\". It can block resources that break the rule." },
  { term: "Bicep", def: "Microsoft's language for describing Azure resources in a file, so you can deploy the same setup again and again." },
  { term: "GRS, GZRS", def: "Geo-redundant storage options: your data is also copied to a second, paired region, so it survives a whole region going down.", more: { href: "/learn/azure-storage-redundancy", label: "Azure storage redundancy" } },
  { term: "LRS", def: "Locally redundant storage: three copies of your data in one datacenter. The cheapest option.", more: { href: "/learn/azure-storage-redundancy", label: "Azure storage redundancy" } },
  { term: "Microsoft Entra ID", def: "Microsoft's identity service for users, groups and sign-ins. It used to be called Azure Active Directory (Azure AD)." },
  { term: "Network security group (NSG)", def: "A list of allow and deny rules for network traffic to a subnet or VM. Rules are checked from the lowest priority number up, and the first match wins." },
  { term: "Paired region", def: "The second region Azure uses for geo-redundant copies, for example Canada East for Canada Central." },
  { term: "RBAC (role-based access control)", def: "How Azure decides who can do what: you assign a role, such as Reader, to a person or group at a scope, such as one resource group." },
  { term: "Region", def: "A geographic area with Azure datacenters, for example Canada Central (Toronto)." },
  { term: "Resource group", def: "A folder in Azure that holds related resources, so you can manage, secure and delete them together." },
  { term: "Resource lock", def: "A guard on a resource or resource group. A Delete lock stops deletes; a ReadOnly lock also stops changes." },
  { term: "SAS (shared access signature)", def: "A link-like token that gives limited access to storage, for a limited time, without sharing the account keys." },
  { term: "SKU", def: "Short for stock keeping unit: Azure's word for which version or size of a product you picked, such as Standard_GZRS or a VM size." },
  { term: "Subscription", def: "The Azure account that resources belong to and that gets the bill." },
  { term: "Virtual network (VNet)", def: "Your own private network in Azure. Peering connects two VNets, but only those two: it is not transitive." },
  { term: "ZRS", def: "Zone-redundant storage: three copies across three availability zones in one region, so a datacenter failure does not stop you.", more: { href: "/learn/azure-storage-redundancy", label: "Azure storage redundancy" } },
];

const idOf = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function List({ terms }: { terms: Term[] }) {
  return (
    <dl className="gloss">
      {terms.map(t => (
        <div key={t.term}>
          <dt id={idOf(t.term)}>{t.term}</dt>
          <dd>
            {t.def}
            {t.more && <span className="note">Learn more: <Link href={t.more.href}>{t.more.label}</Link></span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export default function Glossary() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    name: "Git and Azure glossary",
    url: `${site.url}/learn/glossary`,
    hasDefinedTerm: [...git, ...azure].map(t => ({
      "@type": "DefinedTerm",
      name: t.term,
      description: t.def,
      url: `${site.url}/learn/glossary#${idOf(t.term)}`,
    })),
  };
  return (
    <div className="wrap prose">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <div className="page-head">
        <p className="note"><Link href="/learn">Learn</Link> / Glossary</p>
        <h1 style={{ fontSize: "clamp(1.9rem, 4vw, 2.7rem)" }}>Git and Azure glossary</h1>
        <p className="lede">
          The words beginners trip over, in plain English. One or two sentences each, with a link to
          the guide that shows it in action.
        </p>
      </div>
      <nav className="az-index" aria-label="Jump to a section">
        <a href="#git-and-github">Git and GitHub</a>
        <a href="#azure">Azure</a>
      </nav>
      <h2 id="git-and-github" style={{ marginTop: 0 }}>Git and GitHub</h2>
      <List terms={git} />
      <h2 id="azure">Azure</h2>
      <List terms={azure} />
      <p className="report">
        <strong>Missing a word, or is a definition unclear?</strong>{" "}
        <a href={`mailto:${site.email}?subject=${encodeURIComponent("Glossary: add or fix a term")}`}>Email me</a> and I will add or fix it.
      </p>
    </div>
  );
}
