import Link from "next/link";
import Article, { articleMetadata } from "@/components/Article";
import Explain from "@/components/Explain";

const slug = "az-104-study-plan";
export const metadata = articleMetadata(slug);

const labs = "https://github.com/azureawscert-a11y/az104-field-labs/tree/main";

const domains = [
  ["Manage Azure identities and governance", "20 to 25%", "1 and 2"],
  ["Implement and manage storage", "15 to 20%", "3"],
  ["Deploy and manage Azure compute resources", "20 to 25%", "4"],
  ["Implement and manage virtual networking", "15 to 20%", "5"],
  ["Monitor and maintain Azure resources", "10 to 15%", "6"],
];

type Week = { n: string; learn: string; labs: React.ReactNode; check: string };
const weeks: Week[] = [
  {
    n: "1",
    learn: "Setup, then Microsoft Entra users and groups, licences, guest users, self-service password reset",
    labs: <><Link href="/learn/read-azure-cli">Read the Azure CLI</Link>; setup scripts; <a href={`${labs}/labs/01-onboard-user-rbac`}>lab 01</a></>,
    check: "Explain in two sentences what a group is for and why you give roles to groups, not people",
  },
  {
    n: "2",
    learn: "RBAC roles and scopes, Azure Policy, locks, tags, budgets, management groups",
    labs: <><a href={`${labs}/labs/02-tags-policy-lock`}>Lab 02</a>; redo lab 01 by hand</>,
    check: "Say which tool answers each question: who can do it (RBAC), what may exist (Policy), what must not be deleted (lock)",
  },
  {
    n: "3",
    learn: "Storage accounts, redundancy, SAS, keys, firewalls, Azure Files, blob tiers, soft delete, versioning",
    labs: <><a href={`${labs}/labs/03-storage-sas-lifecycle`}>Labs 03</a> and <a href={`${labs}/labs/04-file-share-snapshots`}>04</a>; <Link href="/learn/azure-storage-redundancy">redundancy guide</Link></>,
    check: "Draw LRS, ZRS, GRS and GZRS from memory",
  },
  {
    n: "4",
    learn: "Bicep and ARM templates, VMs, disks, sizes, zones, scale sets, containers, App Service",
    labs: <><a href={`${labs}/labs/05-vm-bicep-whatif`}>Labs 05</a> to <a href={`${labs}/labs/08-acr-aci-container-apps`}>08</a></>,
    check: "Read a Bicep file you did not write and say what it builds",
  },
  {
    n: "5",
    learn: "VNets, subnets, peering, routes, NSGs, Bastion, service and private endpoints, DNS, load balancers",
    labs: <><a href={`${labs}/labs/09-hub-spoke-nsg-netwatcher`}>Labs 09</a> and <a href={`${labs}/labs/10-private-endpoint-dns`}>10</a></>,
    check: "Draw a hub and spoke network and say why spoke 1 cannot reach spoke 2 by peering alone",
  },
  {
    n: "6",
    learn: "Metrics, logs, KQL, alerts, Network Watcher, Backup, Site Recovery, then your weakest domain",
    labs: <><a href={`${labs}/labs/11-log-analytics-alerts`}>Labs 11</a> and <a href={`${labs}/labs/12-vm-backup-restore`}>12</a>; the <a href={`${labs}/capstone`}>capstone</a></>,
    check: "Microsoft's free practice assessment, then the ready check below",
  },
];

export default function Page() {
  return (
    <Article
      slug={slug}
      lede="A six-week plan for the AZ-104 Azure Administrator exam: what to learn each week, which free lab to do, how to check yourself, what to skip, and what it costs in Azure."
    >
      <h2 style={{ marginTop: 0 }}>A few words first</h2>
      <ul>
        <li><strong>AZ-104:</strong> Microsoft&apos;s exam for the Azure Administrator Associate certification. It tests whether you can run Azure day to day: people, permissions, storage, servers, networks and backups.</li>
        <li><strong>Domain:</strong> one of the five skill areas the exam is split into. Each has a weight: roughly how much of the exam it is.</li>
        <li><strong>Subscription:</strong> the Azure account that gets the bill. Practise in one you are allowed to break, never your employer&apos;s.</li>
        <li><strong>Resource group:</strong> a folder in Azure that holds related resources. Delete the group and everything in it goes.</li>
        <li><strong>Lab:</strong> one of my free, hands-on tasks, written as a work ticket. A script builds it, another checks it, a third deletes it.</li>
        <li><strong>Microsoft Entra ID:</strong> Azure&apos;s list of users and groups, and how they sign in. It used to be called Azure AD.</li>
        <li><strong>Cloud Shell:</strong> a terminal inside the Azure portal, already signed in, with the Azure CLI (the <code>az</code> command) installed.</li>
      </ul>

      <h2>Exam facts</h2>
      <ul>
        <li><strong>Time:</strong> 100 minutes. It is proctored, and some questions can be interactive.</li>
        <li><strong>Pass mark:</strong> 700 on a scale of 1 to 1,000. It is a scaled score, not 70%.</li>
        <li><strong>Outline:</strong> skills measured as of 17 April 2026. No newer version was announced on the day I checked.</li>
        <li><strong>If you fail:</strong> you can retake it 24 hours after the first try. Later retakes have longer waits.</li>
        <li><strong>Renewal:</strong> the certification lasts 12 months. You renew it with a free online assessment on Microsoft Learn.</li>
        <li><strong>Tip:</strong> book with a personal Microsoft account. Microsoft warns that a work or school account can lose your exam records when you leave.</li>
      </ul>
      <p className="note">
        Checked on 22 December 2026 against the official{" "}
        <a href="https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-104">AZ-104 study guide</a>{" "}
        and the <a href="https://learn.microsoft.com/en-us/credentials/certifications/azure-administrator/">Azure Administrator Associate page</a>.
        The price depends on your country; pick yours on that page.
      </p>

      <h2>Where the marks are</h2>
      <div className="tbl"><table>
        <thead><tr><th>Domain</th><th>Weight</th><th>Week</th></tr></thead>
        <tbody>
          {domains.map(([d, w, wk]) => (
            <tr key={d}><td>{d}</td><td style={{ whiteSpace: "nowrap" }}>{w}</td><td>{wk}</td></tr>
          ))}
        </tbody>
      </table></div>
      <p>
        Identity and compute are close to half the exam, so identity gets two weeks. For every
        skill in each domain, and which lab covers it, see the{" "}
        <Link href="/learn/az-104-study-map">AZ-104 domain map</Link>.
      </p>

      <h2>The six-week plan</h2>
      <p>
        About 60 to 90 minutes a day, five days a week: roughly 5 to 7 hours a week. Spend a
        third of it reading and the rest doing labs and questions. New to Azure? Make it eight
        weeks by giving weeks 4 and 5 two weeks each.
      </p>
      {weeks.map(w => (
        <div key={w.n}>
          <h3>Week {w.n}</h3>
          <ul>
            <li><strong>Learn:</strong> {w.learn}.</li>
            <li><strong>Do:</strong> {w.labs}.</li>
            <li><strong>Check yourself:</strong> {w.check}.</li>
          </ul>
        </div>
      ))}
      <p>
        For the reading, use Microsoft Learn&apos;s free AZ-104 course. It has six learning
        paths, one for prerequisites and one per area, and each matches a week above.
      </p>

      <h2>Day 1: check where you are working</h2>
      <p>
        Open Cloud Shell: in the Azure portal, click the <code>&gt;_</code> button at the top and
        choose <strong>Bash</strong>. Then run the labs&apos; setup steps from{" "}
        <Link href="/learn/free-az-104-labs">12 free AZ-104 hands-on labs</Link>: they set a
        monthly budget alert of 20 in your currency and find a region that works. Before every
        lab, check which subscription you are in:
      </p>
      <Explain
        lines={[
          "az account show -o table",
          "EnvironmentName    IsDefault    Name    State    TenantId (trimmed)",
          "-----------------  -----------  ------  -------  ------------------------------------",
          "AzureCloud         True         Lab     Enabled  00000000-0000-0000-0000-000000000000",
        ]}
        parts={[
          { code: "az", kind: "tool", says: "The Azure CLI, the command line tool for Azure." },
          { code: "account", kind: "what", says: "What it works on: your signed-in subscription." },
          { code: "show", kind: "act", says: "Print details. It only reads and changes nothing." },
          { code: "-o table", kind: "flag", says: "Short for --output table: print a neat table instead of JSON." },
          { code: "Name    Lab", kind: "other", says: "The output: the subscription every command will now use. If it is not your practice one, switch with az account set --subscription \"Lab\" (use your own name)." },
        ]}
        say="Azure, show me which subscription I am using, as a table."
      />

      <h2>End of every week: is anything still running?</h2>
      <p>
        Every lab has a <code>cleanup.sh</code> script. This check proves you ran it. The labs
        name their resource groups <code>rg-az104-lab01</code> to <code>rg-az104-lab12</code>.
      </p>
      <Explain
        lines={[`az group list --query "[?starts_with(name,'rg-az104')].name" -o tsv`]}
        parts={[
          { code: "az", kind: "tool", says: "The Azure CLI." },
          { code: "group", kind: "what", says: "Resource groups." },
          { code: "list", kind: "act", says: "List them all. It only reads." },
          { code: "--query", kind: "flag", says: "Filter the answer before it is printed." },
          { code: "[?starts_with(name,'rg-az104')]", kind: "val", says: "Keep only groups whose name starts with rg-az104. [? ] means: keep the items where this is true." },
          { code: ".name", kind: "val", says: "From each one, print only its name." },
          { code: "-o tsv", kind: "flag", says: "Output as plain text, one name per line, with no quotes." },
        ]}
        say="Azure, list my resource groups, keep only the lab ones, and print just their names."
      />
      <p><strong>Guess first:</strong> what does it print if you cleaned up every lab? Run it before you open the answer.</p>
      <details className="answer">
        <summary>Show the answer</summary>
        <p>
          Nothing at all. An empty list prints no lines. If you see a name, such as{" "}
          <code>rg-az104-lab05</code>, that lab is still running and still costing money.
        </p>
      </details>
      <p>Delete a leftover group like this:</p>
      <Explain
        lines={["az group delete -n rg-az104-lab05 --yes --no-wait"]}
        parts={[
          { code: "az group", kind: "what", says: "The Azure CLI, working on resource groups." },
          { code: "delete", kind: "act", says: "Delete the group and everything inside it. This cannot be undone." },
          { code: "-n rg-az104-lab05", kind: "flag", says: "Short for --name: which group. Use the name the list printed." },
          { code: "--yes", kind: "flag", says: "Do not ask \"Are you sure?\" first." },
          { code: "--no-wait", kind: "flag", says: "Give the prompt back now and let the delete finish in the background. It prints nothing. Run the list again in a few minutes to confirm it is gone." },
        ]}
        say="Azure, delete the resource group rg-az104-lab05 and everything in it, without asking, and don't make me wait."
      />

      <h2>What to skip</h2>
      <ul>
        <li><strong>Deep networking products.</strong> Know in one sentence what Application Gateway, Front Door, VPN Gateway and ExpressRoute are. They are not outline items, so do not build them.</li>
        <li><strong>Memorizing every flag.</strong> Learn the pattern instead: tool, what, action, flags. Questions ask you to read commands more than write them from memory.</li>
        <li><strong>Old names.</strong> Learn Microsoft Entra ID, not Azure AD. Expect the new names on the exam.</li>
        <li><strong>Question dumps.</strong> Copies of real exam questions break Microsoft&apos;s rules and can get your certification revoked. Use original questions like my <Link href="/learn/az-104-practice-questions">10 free AZ-104 practice questions</Link>.</li>
      </ul>

      <h2>What it costs in Azure</h2>
      <p>
        Labs 01 and 02 are free. Most others cost cents, and the VM, App Service and networking
        labs cost a few cents an hour while they run. If you delete each lab the same day, the
        whole plan is a few dollars and stays well under the 20 a month budget alert. The real
        risk is forgetting a lab for a week, which is why the end of week check above matters.
      </p>

      <h2>Ready check before you book</h2>
      <ul>
        <li>75% or more on Microsoft&apos;s free practice assessment, linked from the exam page.</li>
        <li>You can do every lab ticket without looking at its <code>deploy.sh</code>.</li>
        <li>You have clicked through the exam sandbox once, so the screens do not surprise you.</li>
        <li>For every bullet on the official outline, you can explain it out loud in two sentences.</li>
      </ul>

      <h2>If something goes wrong</h2>
      <div className="tbl"><table>
        <thead><tr><th>Problem</th><th>What to do</th></tr></thead>
        <tbody>
          <tr><td>A VM lab fails with <code>SkuNotAvailable</code> or <code>QuotaExceeded</code></td><td>Follow <Link href="/learn/azure-skunotavailable-quotaexceeded">Fix Azure SkuNotAvailable and QuotaExceeded</Link>, or rerun <code>check-region.sh</code>.</td></tr>
          <tr><td><code>ERROR: Please run &apos;az login&apos; to setup account.</code></td><td>You are signed out. Run <code>az login</code>, or use Cloud Shell, which signs you in.</td></tr>
          <tr><td>You created things in the wrong subscription</td><td>Run the lab&apos;s <code>cleanup.sh</code> there, then <code>az account set</code> to switch.</td></tr>
          <tr><td>The budget alert email arrived</td><td>Run the end of week check now and delete what is left.</td></tr>
          <tr><td>You are a week behind</td><td>Stretch to eight weeks. Do not skip labs to catch up; reading alone does not stick.</td></tr>
          <tr><td>One domain keeps failing in practice questions</td><td>Redo that week&apos;s labs by typing the commands yourself, then retest.</td></tr>
        </tbody>
      </table></div>

      <p className="note">
        Exam facts and the outline checked on 22 December 2026 on Microsoft Learn: the{" "}
        <a href="https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-104">AZ-104 study guide</a>,
        the <a href="https://learn.microsoft.com/en-us/credentials/certifications/azure-administrator/">Azure Administrator Associate certification</a>{" "}
        and the <a href="https://learn.microsoft.com/en-us/cli/azure/group">az group reference</a>.
        Microsoft updates the outline from time to time, so check it again before you book.
      </p>
    </Article>
  );
}
