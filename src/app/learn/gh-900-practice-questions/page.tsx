import Link from "next/link";
import Article, { articleMetadata } from "@/components/Article";
import Practice from "@/components/Practice";

const slug = "gh-900-practice-questions";
export const metadata = articleMetadata(slug);

export default function Page() {
  return (
    <Article
      slug={slug}
      lede="Ten free GH-900 GitHub Foundations practice questions, at least one from each exam domain. Pick your answer first, then open it: every answer says why the right option is right and why the others are wrong."
    >
      <h2 style={{ marginTop: 0 }}>How to use these questions</h2>
      <ul>
        <li><strong>Answer before you look.</strong> Say your letter out loud or write it down, then open the answer. Guessing and checking is how it sticks.</li>
        <li><strong>Read the wrong options too.</strong> The exam loves &ldquo;which one?&rdquo; pairs, like fork vs template or Codespaces vs github.dev.</li>
        <li><strong>These are original questions</strong> I wrote in the style of the exam. They are not real exam questions, and nobody should share real ones: that breaks Microsoft&apos;s exam rules.</li>
      </ul>
      <p>
        Want the plan behind them? The <Link href="/learn/gh-900-study-plan">GH-900 study plan</Link> lists
        the seven domains, their weights and a four-week schedule.
      </p>

      <h2>Git and GitHub basics (25 to 30%)</h2>
      <Practice start={1} questions={[
        {
          q: <>A teammate says &ldquo;Git and GitHub are the same thing.&rdquo; Which statement is correct?</>,
          options: [
            "GitHub is the program you install to make commits, and Git is the website.",
            "Git is a version control system that runs on your own computer. GitHub hosts Git repositories online and adds teamwork tools such as pull requests and issues.",
            "Git only works while you are connected to GitHub.",
            "You need a GitHub account to create a branch.",
          ],
          answer: 1,
          why: <>Git is the program: it saves commits and makes branches on your computer, even with no internet. GitHub is a service built around Git. A is the wrong way round, and C and D are false because Git works fully offline.</>,
          learn: <>Learn more: <Link href="/learn/how-git-works">How Git works</Link>.</>,
        },
        {
          q: "Which order follows GitHub Flow for a small change?",
          options: [
            "Commit on main, open a pull request, create a branch, merge.",
            "Create a branch, commit your changes, open a pull request, get a review, merge, delete the branch.",
            "Fork the repository, merge, ask for a review, commit.",
            "Open a pull request, create a branch, commit, merge.",
          ],
          answer: 1,
          why: <>GitHub Flow keeps <code>main</code> always working: every change starts on its own branch, goes through a pull request and review, then merges. Deleting the branch afterwards keeps the repository tidy. The other orders either commit straight to main or open a pull request before there is anything to review.</>,
        },
      ]} />

      <h2>Work with GitHub repositories (10 to 15%)</h2>
      <Practice start={3} questions={[
        {
          q: <>Every pull request that changes files in the <code>docs/</code> folder should automatically ask the docs team for a review. What do you add to the repository?</>,
          options: [
            <>A <code>CONTRIBUTING.md</code> file</>,
            <>A <code>CODEOWNERS</code> file that maps <code>docs/</code> to the docs team</>,
            <>A <code>.gitignore</code> entry for <code>docs/</code></>,
            <>A <code>LICENSE</code> file</>,
          ],
          answer: 1,
          why: <>A <code>CODEOWNERS</code> file names who owns which paths, and GitHub requests a review from those owners when a pull request touches their files. <code>CONTRIBUTING.md</code> explains how to contribute, <code>.gitignore</code> tells Git which files not to track, and <code>LICENSE</code> sets how others may use the code.</>,
        },
      ]} />

      <h2>Collaborate using GitHub (10 to 15%)</h2>
      <Practice start={4} questions={[
        {
          q: <>Your open-source project gets many &ldquo;How do I&hellip;?&rdquo; questions and feature ideas, mixed in with real bug reports. Where should the questions and ideas go?</>,
          options: ["Issues, with no labels", "GitHub Discussions", "The repository wiki", "Gists"],
          answer: 1,
          why: <>Discussions are for open-ended conversation: questions, ideas and announcements. Issues are for work someone will track and close, like a bug. A wiki is documentation, and a gist is a single shared snippet. A discussion can be turned into an issue later if it becomes real work.</>,
        },
      ]} />

      <h2>Apply modern development practices (10 to 15%)</h2>
      <Practice start={5} questions={[
        {
          q: "You want to open a repository in your browser, run its test suite in a terminal, and use editor extensions that need a running machine. Which do you use?",
          options: ["github.dev", "GitHub Codespaces", "A gist", "GitHub Pages"],
          answer: 1,
          why: <>A codespace is a full development machine in the cloud, with a terminal, so you can install tools and run tests. github.dev (press <code>.</code> on a repository) is a lightweight editor in the browser with no terminal and nothing to run code on. Gists share snippets, and Pages hosts a static website.</>,
        },
        {
          q: "Where must a GitHub Actions workflow file be saved for GitHub to run it?",
          options: [
            <>In <code>.github/workflows/</code>, as a YAML file</>,
            <>In the repository root, as <code>actions.json</code></>,
            <>In <code>.git/hooks/</code></>,
            <>Anywhere, as long as the file name ends in <code>.yml</code></>,
          ],
          answer: 0,
          why: <>GitHub looks for workflows only in <code>.github/workflows/</code>, written in YAML (<code>.yml</code> or <code>.yaml</code>). <code>.git/hooks/</code> holds local Git hooks that run only on your computer and are never pushed.</>,
        },
      ]} />

      <h2>Manage projects with GitHub (5 to 10%)</h2>
      <Practice start={7} questions={[
        {
          q: "Your team plans its work in GitHub Projects and wants to see the items on a timeline, using their start and target dates. Which layout do you choose?",
          options: ["Table", "Board", "Roadmap", "Milestones"],
          answer: 2,
          why: <>Projects has three layouts: table (a spreadsheet), board (columns, like a kanban) and roadmap (a timeline built from date or iteration fields). Milestones are a separate feature that groups issues and pull requests toward a due date, not a Projects layout.</>,
        },
      ]} />

      <h2>Privacy, security and administration (10 to 15%)</h2>
      <Practice start={8} questions={[
        {
          q: "A contractor must be able to label, assign and close issues and pull requests, but must not push code. Which repository role is the least access that allows this?",
          options: ["Read", "Triage", "Write", "Maintain"],
          answer: 1,
          why: <>Triage is made for this: it manages issues and pull requests without write access to the code. Read can open and comment on issues but cannot manage them. Write and Maintain can both push code, which is more than the contractor needs.</>,
        },
        {
          q: <>Nobody should push straight to <code>main</code>. Every change must arrive through a pull request that someone has approved. What do you set up?</>,
          options: [
            <>A <code>CODEOWNERS</code> file on its own</>,
            <>A branch protection rule (or a ruleset) on <code>main</code> that requires a pull request with an approving review</>,
            "Make the repository private",
            <>Rename <code>main</code> to <code>production</code></>,
          ],
          answer: 1,
          why: <>Branch protection rules, and the newer rulesets, are what block direct pushes and require approvals before a merge. <code>CODEOWNERS</code> only decides who gets asked to review; it does not block anything by itself. Making the repository private or renaming the branch changes who can see it or what it is called, not how changes get in.</>,
        },
      ]} />

      <h2>Explore the GitHub community (5 to 10%)</h2>
      <Practice start={10} questions={[
        {
          q: "You want to suggest a fix to a public repository where you do not have write access. What is the usual way?",
          options: [
            <>Clone it and push your fix straight to its <code>main</code></>,
            "Fork it, push a branch with your fix to your fork, then open a pull request to the original repository",
            "Create a new repository from it with Use this template",
            "Post your fix in a gist",
          ],
          answer: 1,
          why: <>A fork is your own copy that stays linked to the original, so you can send changes back with a pull request. You cannot push to a repository you have no write access to. A repository made from a template starts fresh, with no link back and no shared history, so it cannot send a pull request to the original.</>,
        },
      ]} />

      <h2>How did you do?</h2>
      <ul>
        <li><strong>8 to 10 right:</strong> you know the platform. Practise under time pressure next.</li>
        <li><strong>5 to 7:</strong> reread the domains you missed in the <Link href="/learn/gh-900-study-plan">study plan</Link>, then click through each feature on GitHub yourself.</li>
        <li><strong>Under 5:</strong> start with Git itself. <Link href="/learn/how-git-works">How Git works</Link> and the <Link href="/learn/git-practice-drill">free practice drill</Link> cover the base of Domain 1.</li>
      </ul>
      <p>
        The Git / GitHub Study Guide has 145 quiz questions with explained answers, plus a Practice Pack with two
        full practice exams.
      </p>
      <p className="note">
        Questions written by Jey Singh against the{" "}
        <a href="https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/gh-900">official GH-900 study guide</a>{" "}
        (skills measured as of January 2026), checked on 2 December 2026.
      </p>
    </Article>
  );
}
