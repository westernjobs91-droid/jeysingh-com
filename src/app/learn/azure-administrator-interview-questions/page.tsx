import Link from "next/link";
import Article, { articleMetadata } from "@/components/Article";
import { az104 } from "@/lib/site";

const slug = "azure-administrator-interview-questions";
export const metadata = articleMetadata(slug);

type Q = {
  q: string;
  why: string;
  weak: React.ReactNode;
  ok: React.ReactNode;
  strong: React.ReactNode;
  listens: string[];
};

const questions: Q[] = [
  {
    q: "A user can't see a resource group that their teammate can see. How do you investigate?",
    why: "It is the most common access ticket there is, and it shows whether you understand how Azure role assignments are inherited.",
    weak: <>&ldquo;I&apos;d make them Owner on the subscription so it&apos;s sorted.&rdquo;</>,
    ok: <>&ldquo;I&apos;d check their role assignments and add Reader on the resource group.&rdquo; It works, but it guesses at the cause.</>,
    strong: <>&ldquo;I compare the two users first. On the resource group I use <em>Check access</em> for each, or{" "}
      <code>az role assignment list --assignee</code> with <code>--include-groups --include-inherited</code>. Usually the
      teammate gets access through a group or from a higher scope like the subscription. I fix it the same way the team gets
      access, normally by adding the user to that group, after the owner approves. New assignments can take a few minutes,
      so I tell the user that.&rdquo;</>,
    listens: ["Compares with the user who works", "Finds the source: a group or an inherited scope", "Fixes it through the group", "Mentions approval and the delay"],
  },
  {
    q: "Someone asks to be made Owner of the subscription \"to save time\". What do you do?",
    why: "Pressure from senior people is real. Interviewers want to see judgment and tact, not a flat yes or no.",
    weak: <>&ldquo;Sure, done.&rdquo; Or a flat &ldquo;No.&rdquo;</>,
    ok: <>&ldquo;No, I&apos;d give them Contributor instead.&rdquo; Better, but still a guess at what they need.</>,
    strong: <>&ldquo;I ask what they&apos;re trying to do. Usually it&apos;s one task, like deploying to one resource group,
      so the answer is Contributor or a narrower role there. If they need to grant access to others, Role Based Access
      Control Administrator with a condition (for example, may only assign Reader) is safer than Owner. Anything high goes
      through PIM with approval and a time limit. I explain why in one line: Owner can grant access and remove locks, so
      one mistake reaches everything.&rdquo;</>,
    listens: ["A question about the task first", "Least privilege offered", "Time-limited if high rights are needed", "Explains the risk briefly"],
  },
  {
    q: "A partner needs to upload files to one container for a week. What do you give them?",
    why: "A classic ticket. It tests scope, expiry and how you would take access back.",
    weak: <>&ldquo;I&apos;d send them the storage account key.&rdquo;</>,
    ok: <>&ldquo;A SAS token valid for a week.&rdquo; The right tool, without the details.</>,
    strong: <>&ldquo;A SAS for that one container only, with create and write permissions, HTTPS only, ending in seven days.
      If I may need to revoke it early, I&apos;d make it a service SAS tied to a stored access policy, so changing the policy
      kills it without rotating keys. Otherwise a short user delegation SAS is the safer kind. If the partner can sign in
      as a guest, a data role on that container avoids sharing a token, but Storage Blob Data Contributor also lets them
      read and delete, so the create-and-write SAS is tighter for an upload-only job. Never the account key.&rdquo;</>,
    listens: ["Smallest scope and permissions", "An expiry", "A way to revoke it", "The Entra ID option if it fits"],
  },
  {
    q: "How do you choose between the Hot, Cool, Cold and Archive tiers?",
    why: "Cost questions come up in every admin job.",
    weak: <>&ldquo;Archive for everything, it&apos;s the cheapest.&rdquo;</>,
    ok: <>Lists the tiers by price, but not the catches.</>,
    strong: <>&ldquo;By how often the data is read and how long it stays. Hot for data in daily use. Cool for monthly, with a
      30-day minimum. Cold for rare reads, 90 days. Archive for records you almost never read, 180 days, and it&apos;s
      offline: reading means rehydrating, which can take up to 15 hours. Storage gets cheaper as you go down, reading gets
      more expensive. I&apos;d automate it with a lifecycle rule rather than moving blobs by hand.&rdquo;</>,
    listens: ["How often data is read drives the choice", "Minimum days and early deletion fees", "Archive is offline", "Lifecycle rules do the moving"],
  },
  {
    q: "How do an NSG on a subnet and an NSG on a NIC work together?",
    why: "Most \"I can't connect\" tickets end at a network security group.",
    weak: <>&ldquo;The NIC one overrides the subnet one.&rdquo;</>,
    ok: <>&ldquo;Both apply.&rdquo; Correct, but without the order.</>,
    strong: <>&ldquo;Both must allow the traffic. Inbound, the subnet NSG is checked first, then the NIC&apos;s. Outbound, the
      NIC&apos;s first, then the subnet&apos;s. In each NSG the lowest priority number that matches wins and stops the
      check. To see the real result I look at effective security rules on the NIC, and IP flow verify for one specific
      flow. To keep things simple I&apos;d usually use NSGs at subnet level only.&rdquo;</>,
    listens: ["Both must allow", "The order for each direction", "How priority works", "The tools that prove it"],
  },
  {
    q: "One backend VM behind a load balancer never gets traffic. What do you check?",
    why: "Load balancers are simple until one backend goes quiet.",
    weak: <>&ldquo;Restart the load balancer.&rdquo;</>,
    ok: <>&ldquo;Check the health probe.&rdquo; The right start, without detail.</>,
    strong: <>&ldquo;The health probe status for that instance first. Then on the VM: is the app listening on the
      probe&apos;s port, and for an HTTP probe, does the path return 200? Is the OS firewall blocking it? Does the NSG allow
      the AzureLoadBalancer service tag, where probes come from 168.63.129.16? And is the VM&apos;s NIC actually in the
      backend pool? I compare everything with a VM that works.&rdquo;</>,
    listens: ["The probe first", "App, OS firewall and NSG, in that order", "Where probes come from", "Compares with a working VM"],
  },
  {
    q: "Metrics versus logs: what's the difference, and when do you use each?",
    why: "It is the base of every monitoring question.",
    weak: <>&ldquo;Same thing.&rdquo;</>,
    ok: <>Defines both, but says nothing about collection or cost.</>,
    strong: <>&ldquo;Metrics are numbers at regular intervals, like CPU percent. Platform metrics are collected automatically,
      are fast and cheap, and are kept 93 days. Logs are records you query with KQL in a Log Analytics workspace. The
      activity log is collected for you; resource and guest logs need a diagnostic setting or an agent with a data
      collection rule, and you pay for what you ingest. Metrics for fast threshold alerts, logs for investigation: who did
      what, which sign-ins failed.&rdquo;</>,
    listens: ["Automatic versus configured", "How each is charged", "How long each is kept", "A use for each"],
  },
  {
    q: "Explain RPO and RTO, and how they change your backup and recovery design.",
    why: "It comes up in interviews for any role that touches backup.",
    weak: <>Mixes the two up.</>,
    ok: <>Correct definitions, nothing about design.</>,
    strong: <>&ldquo;RPO is how much data you can afford to lose, measured in time. RTO is how long you can be down. If
      payroll has an RPO of one hour, VM backup can&apos;t meet it: even the Enhanced policy runs every 4 hours at most.
      We&apos;d add database log backups or Site Recovery replication, and still keep normal backups, because replication
      copies mistakes too. If RTO is four hours, restoring a big VM from a vault might be too slow; a Site Recovery
      failover is usually much faster. Smaller numbers cost more, and only a test tells you the real ones.&rdquo;</>,
    listens: ["Correct definitions", "Each number mapped to a tool", "The cost trade-off"],
  },
];

export default function Page() {
  return (
    <Article
      slug={slug}
      lede="I run a staffing firm and screen candidates for IT roles. These are 8 questions that come up again and again for junior Azure administrator jobs, each with a weak, an OK and a strong answer, and what the interviewer is listening for."
    >
      <h2 style={{ marginTop: 0 }}>How to use these questions</h2>
      <ul>
        <li><strong>Say your answer out loud first,</strong> then read the three versions. Most people land on the OK answer.</li>
        <li><strong>The strong answers share a pattern:</strong> ask or check before acting, give the smallest fix that works, name the tool that proves it, and say what you would tell the user.</li>
        <li><strong>Don&apos;t memorize the wording.</strong> Interviewers notice. Learn the order of the steps and say it in your own words.</li>
        <li><strong>Scores</strong> are out of 5: 1 to 2 is weak, 3 is OK, 5 is strong. A 4 is a strong answer missing one detail.</li>
      </ul>

      {questions.flatMap((x, i) => [
        <h2 key={`h${i}`}>{i + 1}. {x.q}</h2>,
        <p key={`w${i}`}><strong>Why they ask:</strong> {x.why}</p>,
        <p key={`a${i}`}><strong>Weak (1 to 2):</strong> {x.weak}</p>,
        <p key={`b${i}`}><strong>OK (3):</strong> {x.ok}</p>,
        <div key={`c${i}`} className="callout"><p><strong>Strong (5):</strong> {x.strong}</p></div>,
        <p key={`l${i}`}><strong>What the interviewer listens for:</strong> {x.listens.join(". ")}.</p>,
      ])}

      <h2>Practice the hands-on part too</h2>
      <p>
        Interviewers can tell when an answer comes from doing the work. You can try most of these yourself with the{" "}
        <Link href="/learn/free-az-104-labs">12 free AZ-104 hands-on labs</Link>: role assignments, SAS tokens, storage
        tiers, NSGs, load balancers, alerts and backup. Before you answer the NSG and load balancer questions in a real
        interview, run IP flow verify and check a health probe once yourself.
      </p>

      <h2>The full interview kit</h2>
      <p>
        These 8 questions come from my{" "}
        <a href={az104.extras[1].href}>AZ-104 Recruiter Interview Kit</a>: 50 questions across the recruiter screen and all
        five AZ-104 domains, each with weak, OK and strong answers and a score, plus a six-step method for &ldquo;walk me
        through it&rdquo; questions, a 30-minute mock interview and a score sheet. It is also in the{" "}
        <a href={az104.extras[2].href}>Job-Ready Bundle</a>.
      </p>
      <p className="note">
        Every question here is my own. None are real exam questions. Service limits (tier minimums, metric retention,
        backup frequency) were checked against Microsoft Learn in December 2026.
      </p>
    </Article>
  );
}
