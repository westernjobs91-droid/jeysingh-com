// Free articles under /learn. Add new ones here so the Learn page,
// the sitemap and the "related" links pick them up.
export type ArticleMeta = {
  slug: string;
  title: string;
  description: string;
  topic: "Git" | "GH-900" | "AZ-104" | "Careers";
  book: "git" | "az104" | null;
  published: string; // YYYY-MM-DD
  updated: string;
  minutes: number;
};

export const articles: ArticleMeta[] = [
  {
    slug: "git-not-a-git-repository",
    title: "fatal: not a git repository: how to fix it",
    description:
      "fatal: not a git repository means your terminal is in the wrong folder. Find where you are, look for .git and cd into your repo. Real output for each step.",
    topic: "Git", book: "git", published: "2026-12-29", updated: "2026-12-29", minutes: 6,
  },
  {
    slug: "az-104-study-plan",
    title: "AZ-104 study plan 2026: a 6-week plan",
    description:
      "A six-week AZ-104 study plan: what to learn each week, which free lab to do, how to check yourself, what to skip and what it costs in Azure.",
    topic: "AZ-104", book: "az104", published: "2026-12-22", updated: "2026-12-22", minutes: 9,
  },
  {
    slug: "git-fetch-vs-git-pull",
    title: "git fetch vs git pull: what each one does",
    description:
      "git fetch downloads new commits and changes nothing. git pull fetches, then merges or rebases into your branch. Real output, and why fetched branches hide.",
    topic: "Git", book: "git", published: "2026-12-15", updated: "2026-12-15", minutes: 8,
  },
  {
    slug: "azure-administrator-interview-questions",
    title: "Azure administrator interview questions a recruiter actually asks",
    description:
      "8 Azure admin interview questions with weak, OK and strong answers, written by a recruiter: RBAC, SAS, storage tiers, NSGs, load balancers, monitoring and backup.",
    topic: "Careers", book: "az104", published: "2026-12-09", updated: "2026-12-09", minutes: 12,
  },
  {
    slug: "azure-skunotavailable-quotaexceeded",
    title: "Fix Azure SkuNotAvailable and QuotaExceeded",
    description:
      "VM will not create? SkuNotAvailable means the size is not offered in that region; QuotaExceeded means your vCPU limit is too low. Find a size that works.",
    topic: "AZ-104", book: "az104", published: "2026-12-08", updated: "2026-12-08", minutes: 8,
  },
  {
    slug: "gh-900-practice-questions",
    title: "GH-900 practice questions: 10 free questions with answers",
    description:
      "Ten free GitHub Foundations (GH-900) practice questions across all seven domains, each with the answer explained and why the other options are wrong.",
    topic: "GH-900", book: "git", published: "2026-12-02", updated: "2026-12-02", minutes: 12,
  },
  {
    slug: "az-104-practice-questions",
    title: "AZ-104 practice questions: 10 free questions with answers",
    description:
      "Ten free AZ-104 practice questions as workplace scenarios across all five domains: RBAC, Policy, storage, VMs, NSGs, peering and alerts, with answers explained.",
    topic: "AZ-104", book: "az104", published: "2026-12-02", updated: "2026-12-02", minutes: 15,
  },
  {
    slug: "how-git-works",
    title: "How Git works: files, staging and commits",
    description:
      "How Git thinks, in plain English: the three places a change lives, what a commit, a branch, HEAD and origin really are, with real output and one diagram.",
    topic: "Git", book: "git", published: "2026-12-02", updated: "2026-12-02", minutes: 8,
  },
  {
    slug: "git-practice-drill",
    title: "Free Git practice drill: split messy changes",
    description:
      "A free hands-on Git drill: a practice repo with a mess, a work ticket and a checker that prints PASS or FAIL. Practise git diff, git add -p and git restore.",
    topic: "Git", book: "git", published: "2026-12-02", updated: "2026-12-02", minutes: 30,
  },
  {
    slug: "az-104-study-map",
    title: "AZ-104 domain map: free labs and guides",
    description:
      "The five AZ-104 exam domains and their weights, which free labs and guides cover each skill area, and what to study elsewhere. Checked on Microsoft Learn.",
    topic: "AZ-104", book: "az104", published: "2026-12-02", updated: "2026-12-22", minutes: 6,
  },
  {
    slug: "git-errors",
    title: "Git error messages and how to fix them",
    description:
      "Every common Git error in one place: not a git repository, merge conflict, local changes would be overwritten, fetch first and more, with the fix for each.",
    topic: "Git", book: "git", published: "2026-12-02", updated: "2026-12-02", minutes: 7,
  },
  {
    slug: "git-push-rejected-fetch-first",
    title: "Fix git push rejected: \"main -> main (fetch first)\"",
    description:
      "git push rejected with ! [rejected] main -> main (fetch first)? GitHub has commits you don't. Run git pull --rebase, then push. Why plain git pull fails.",
    topic: "Git", book: "git", published: "2026-11-16", updated: "2026-12-02", minutes: 7,
  },
  {
    slug: "git-reset-vs-revert-vs-restore",
    title: "git revert vs reset vs restore: which one to use",
    description:
      "git restore undoes file changes, git reset moves local commits back, git revert safely undoes a pushed commit. Real commands, one table, and the reflog rescue.",
    topic: "Git", book: "git", published: "2026-11-16", updated: "2026-12-02", minutes: 10,
  },
  {
    slug: "gh-900-study-plan",
    title: "GH-900 GitHub Foundations: exam domains and a 4-week study plan (2026)",
    description:
      "The seven GH-900 domains and their weights from Microsoft's January 2026 outline, exam facts, and a week-by-week plan for beginners.",
    topic: "GH-900", book: "git", published: "2026-11-16", updated: "2026-12-02", minutes: 9,
  },
  {
    slug: "free-az-104-labs",
    title: "12 free AZ-104 hands-on labs (with scripts and costs)",
    description:
      "Free AZ-104 labs written as workplace tickets, each with deploy, verify and cleanup scripts, tested live in Azure in November 2026, with rough costs.",
    topic: "AZ-104", book: "az104", published: "2026-11-16", updated: "2026-12-02", minutes: 5,
  },
  {
    slug: "read-azure-cli",
    title: "How to read any Azure CLI command",
    description:
      "Every az command follows one pattern: tool, what you manage, action, then details. Learn to read Azure CLI and PowerShell commands you have never seen.",
    topic: "AZ-104", book: "az104", published: "2026-11-16", updated: "2026-12-02", minutes: 6,
  },
  {
    slug: "azure-storage-redundancy",
    title: "Azure storage redundancy: LRS vs ZRS vs GRS vs GZRS",
    description:
      "LRS, ZRS, GRS, GZRS and the RA- options in plain English: where the copies live, what each survives, how to pick one, and the CLI to set or change it.",
    topic: "AZ-104", book: "az104", published: "2026-11-27", updated: "2026-12-02", minutes: 7,
  },
  {
    slug: "what-recruiters-check-on-github",
    title: "What recruiters check on your GitHub profile (from a recruiter)",
    description:
      "A technical recruiter's checklist for junior developer and cloud GitHub profiles: pinned projects, READMEs, commit history, pull requests and secrets.",
    topic: "Careers", book: "git", published: "2026-11-16", updated: "2026-11-16", minutes: 5,
  },
  {
    slug: "git-permission-denied-publickey",
    title: "Fix \"git@github.com: Permission denied (publickey)\"",
    description:
      "git clone or git push fails with Permission denied (publickey)? Four safe checks find the cause, then add your SSH key to GitHub or switch to HTTPS.",
    topic: "Git", book: "git", published: "2026-11-17", updated: "2026-12-02", minutes: 8,
  },
  {
    slug: "git-permission-denied-403",
    title: "Fix git push \"Permission denied\" (403) on GitHub",
    description:
      "git push says Permission to OWNER/REPO.git denied and The requested URL returned error: 403? Git used the wrong GitHub account. Check it, then switch.",
    topic: "Git", book: "git", published: "2026-11-24", updated: "2026-12-02", minutes: 7,
  },
  {
    slug: "git-head-detached",
    title: "Fix \"HEAD detached at\": get back to a branch",
    description:
      "HEAD detached at abc1234? You are on a commit, not a branch. Get back with git switch main, and keep any commits you made with git switch -c.",
    topic: "Git", book: "git", published: "2026-12-01", updated: "2026-12-02", minutes: 6,
  },
];

export const findArticle = (slug: string) => articles.find(a => a.slug === slug)!;
