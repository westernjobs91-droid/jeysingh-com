import Link from "next/link";
import Article, { articleMetadata } from "@/components/Article";
import Practice from "@/components/Practice";

const slug = "az-104-practice-questions";
export const metadata = articleMetadata(slug);

const labs = "https://github.com/azureawscert-a11y/az104-field-labs/tree/main/labs";
const Lab = ({ n, folder, label }: { n: string; folder: string; label: string }) => (
  <a href={`${labs}/${folder}`}>Lab {n}: {label}</a>
);

export default function Page() {
  return (
    <Article
      slug={slug}
      lede="Ten free AZ-104 practice questions, written as small workplace scenarios across all five exam domains. Pick your answer first, then open it: every answer explains the right option, the wrong ones, and which free lab lets you try it for real."
    >
      <h2 style={{ marginTop: 0 }}>How to use these questions</h2>
      <ul>
        <li><strong>Find the requirement word first.</strong> &ldquo;Lowest cost&rdquo;, &ldquo;least privilege&rdquo; and &ldquo;no downtime&rdquo; usually decide the answer.</li>
        <li><strong>Answer before you look,</strong> then read why the wrong options are wrong. That is where most marks are lost.</li>
        <li><strong>These are original questions</strong> I wrote in the style of the exam. They are not real exam questions, and nobody should share real ones: that breaks Microsoft&apos;s exam rules.</li>
      </ul>
      <p>
        See how the exam is split, and which free lab covers each skill, in the{" "}
        <Link href="/learn/az-104-study-map">AZ-104 domain map</Link>.
      </p>

      <h2>Identities and governance (20 to 25%)</h2>
      <Practice start={1} questions={[
        {
          q: <>Priya must be able to start, stop and resize the virtual machines in the resource group <code>rg-app</code>. She must not change the virtual network or give anyone else access. Which role do you assign, and where?</>,
          options: [
            "Owner on the subscription",
            <>Contributor on <code>rg-app</code></>,
            <>Virtual Machine Contributor on <code>rg-app</code></>,
            <>Reader on <code>rg-app</code></>,
          ],
          answer: 2,
          why: <>Virtual Machine Contributor manages VMs but not the virtual network or storage they connect to, and it cannot grant access. Assigning it on <code>rg-app</code> keeps it to that one resource group. Contributor could also change the network in that group, Owner could grant access to others across the whole subscription, and Reader cannot start or stop anything.</>,
          learn: <>Try it: <Lab n="01" folder="01-onboard-user-rbac" label="assign a role at resource group scope" />.</>,
        },
        {
          q: <>Every new resource must have a <code>CostCenter</code> tag, and Azure should refuse to create any resource without it. What do you use?</>,
          options: [
            "A custom RBAC role",
            <>Azure Policy, using the built-in <em>Require a tag on resources</em> definition</>,
            "A resource lock",
            "A management group",
          ],
          answer: 1,
          why: <>Azure Policy checks what a resource looks like, and its Deny effect blocks anything that breaks the rule. RBAC decides <em>who</em> can act, not what a resource must contain. A lock stops deletes or changes, and a management group only organizes subscriptions: you would still need a policy assigned to it.</>,
          learn: <>Try it: <Lab n="02" folder="02-tags-policy-lock" label="tags, Azure Policy and a lock" />.</>,
        },
        {
          q: <>Nobody should be able to delete the resources in <code>rg-prod</code> by mistake, but admins must still be able to change their settings. What do you apply to the resource group?</>,
          options: [
            "A ReadOnly lock",
            "A Delete lock (CanNotDelete)",
            "An Azure Policy with the Deny effect",
            "Remove everyone's Contributor role",
          ],
          answer: 1,
          why: <>A Delete lock blocks deletes but still allows changes, and every resource in the group inherits it. A ReadOnly lock blocks changes too, which is more than asked and can break everyday tasks. Policy controls what resources look like, not whether they can be deleted, and removing roles would stop admins changing settings as well.</>,
          learn: <>Try it: <Lab n="02" folder="02-tags-policy-lock" label="tags, Azure Policy and a lock" />.</>,
        },
      ]} />

      <h2>Storage (15 to 20%)</h2>
      <Practice start={4} questions={[
        {
          q: "Data must stay in Canada Central, and must stay readable and writable if one datacenter (one availability zone) in that region fails. What is the lowest-cost redundancy option?",
          options: ["LRS", "ZRS", "GRS", "RA-GZRS"],
          answer: 1,
          why: <>ZRS keeps three copies across three availability zones in one region, so losing one zone does not stop reads or writes. LRS keeps all three copies in a single datacenter. GRS copies data to the paired region, Canada East, which breaks &ldquo;must stay in Canada Central&rdquo;, and RA-GZRS does too while costing more.</>,
          learn: <>Learn more: <Link href="/learn/azure-storage-redundancy">Azure storage redundancy: LRS vs ZRS vs GRS vs GZRS</Link>.</>,
        },
        {
          q: "A partner needs to download files from one blob container for the next 7 days. You must not share the storage account keys. What do you give them?",
          options: [
            "One of the storage account access keys",
            "A shared access signature (SAS) for that container, with read and list permission, that expires in 7 days",
            "Change the container to public access",
            "The Owner role on the storage account",
          ],
          answer: 1,
          why: <>A SAS grants limited permissions to a limited scope for a limited time, which is exactly the ask. An account key gives full control of the whole account, public access opens the container to anyone, and Owner is far more than downloading files. Microsoft recommends a user delegation SAS, signed with Microsoft Entra ID instead of an account key, where you can use one.</>,
          learn: <>Try it: <Lab n="03" folder="03-storage-sas-lifecycle" label="a revocable SAS for a partner" />.</>,
        },
      ]} />

      <h2>Compute (20 to 25%)</h2>
      <Practice start={6} questions={[
        {
          q: "A web app runs on two VMs in one region. It must keep running if a whole datacenter in that region fails. What do you do?",
          options: [
            "Put both VMs in an availability set",
            "Deploy the VMs across availability zones, behind a zone-redundant load balancer",
            "Move to a larger VM size",
            "Add a data disk to each VM",
          ],
          answer: 1,
          why: <>Availability zones are separate datacenters in the same region, so VMs spread across zones survive one datacenter failing. An availability set spreads VMs across racks (fault domains) inside one datacenter: it protects against a rack failure, not a datacenter failure. A bigger size or an extra disk adds no redundancy at all.</>,
        },
        {
          q: "You want to test a new version of an App Service web app with its production settings, switch users to it with no downtime, and switch back fast if something breaks. What do you use?",
          options: [
            "Scale the App Service plan up",
            "A deployment slot, then swap it with production",
            "Restart the web app after deploying",
            "Restore the web app from a backup",
          ],
          answer: 1,
          why: <>Deploy to a staging slot, test it, then swap: the swap warms the new version up before switching traffic, and swapping again rolls back. Deployment slots need the Standard tier or higher. Scaling changes the machine size, a restart causes downtime, and restoring a backup is for recovery, not releases.</>,
          learn: <>Try it: <Lab n="07" folder="07-app-service-slots" label="zero-downtime release with a slot swap" />.</>,
        },
      ]} />

      <h2>Networking (15 to 20%)</h2>
      <Practice start={8} questions={[
        {
          q: <>A network security group on a subnet has two inbound rules. Priority 100: deny TCP 3389 from any source. Priority 200: allow TCP 3389 from your office at <code>203.0.113.10</code>. What happens when you try Remote Desktop from the office?</>,
          options: [
            "It is allowed, because allow rules win",
            "It is denied, because the priority 100 rule is checked first and processing stops at the first match",
            "It is allowed, because the rule with the more specific source wins",
            "It depends on which rule was created first",
          ],
          answer: 1,
          why: <>Azure checks rules from the lowest priority number up and stops at the first rule that matches. The deny rule at 100 matches first, so the allow at 200 is never reached. To let the office in, give the allow rule a lower number, such as 90. Better still, use Azure Bastion so RDP is never open to the internet.</>,
          learn: <>Try it: <Lab n="09" folder="09-hub-spoke-nsg-netwatcher" label="network security groups and Network Watcher" />.</>,
        },
        {
          q: "VNet-A is peered with VNet-Hub, and VNet-Hub is peered with VNet-B. With no other setup, can a VM in VNet-A reach a VM in VNet-B?",
          options: [
            "Yes, peering is transitive",
            "No. Peering is not transitive: peer VNet-A and VNet-B directly, or route their traffic through a firewall or gateway in the hub",
            "Yes, if all three are in the same subscription",
            "Only over the public internet",
          ],
          answer: 1,
          why: <>Each peering connects exactly two virtual networks. Traffic does not pass through a third network on its own, whatever the subscription. Hub-and-spoke designs add a firewall or network virtual appliance in the hub, with routes that send spoke traffic through it, or peer the spokes directly.</>,
          learn: <>Try it: <Lab n="09" folder="09-hub-spoke-nsg-netwatcher" label="hub-spoke peering, proven with Network Watcher" />.</>,
        },
      ]} />

      <h2>Monitor and maintain (10 to 15%)</h2>
      <Practice start={10} questions={[
        {
          q: "Email the on-call team whenever a VM's CPU stays above 80% for 5 minutes. Which two pieces do you create?",
          options: [
            "A metric alert rule on Percentage CPU, and an action group that sends the email",
            "A Log Analytics workspace and a diagnostic setting, nothing else",
            "An activity log entry and a resource lock",
            "An Azure Advisor recommendation and a budget",
          ],
          answer: 0,
          why: <>The alert rule holds the condition (CPU above 80% over 5 minutes), and the action group holds who to tell and how (email, SMS and so on). One action group can serve many alerts. A workspace and diagnostic setting only collect data, and Advisor and budgets do not watch CPU.</>,
          learn: <>Try it: <Lab n="11" folder="11-log-analytics-alerts" label="Log Analytics, KQL and an email alert" />.</>,
        },
      ]} />

      <h2>How did you do?</h2>
      <ul>
        <li><strong>8 to 10 right:</strong> strong. Now do the labs for the questions you got right by luck.</li>
        <li><strong>5 to 7:</strong> check the domain you missed most in the <Link href="/learn/az-104-study-map">domain map</Link>, then run its lab.</li>
        <li><strong>Under 5:</strong> start with <Link href="/learn/read-azure-cli">how to read any Azure CLI command</Link> and the <Link href="/learn/free-az-104-labs">free labs</Link>. Doing the task once makes the question easy.</li>
      </ul>
      <p>
        The AZ-104 Field Guide has 156 original practice questions with explained answers.
      </p>
      <p className="note">
        Questions written by Jey Singh against the{" "}
        <a href="https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-104">official AZ-104 study guide</a>,
        checked on 2 December 2026.
      </p>
    </Article>
  );
}
