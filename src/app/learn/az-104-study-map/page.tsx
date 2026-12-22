import Link from "next/link";
import Article, { articleMetadata } from "@/components/Article";

const slug = "az-104-study-map";
export const metadata = articleMetadata(slug);

const labs = "https://github.com/azureawscert-a11y/az104-field-labs/tree/main/labs";
const lab = (n: string, folder: string, label: string) => (
  <a href={`${labs}/${folder}`}>Lab {n}: {label}</a>
);

type Row = { area: string; covered: React.ReactNode; gaps?: string };
type Domain = { name: string; weight: string; rows: Row[] };

const domains: Domain[] = [
  {
    name: "Manage Azure identities and governance",
    weight: "20 to 25%",
    rows: [
      { area: "Microsoft Entra users and groups", covered: lab("01", "01-onboard-user-rbac", "onboard a new hire (user and group)"), gaps: "Licences, external (guest) users, self-service password reset" },
      { area: "Access to Azure resources (RBAC)", covered: lab("01", "01-onboard-user-rbac", "Reader role at resource group scope") },
      { area: "Subscriptions and governance", covered: <>{lab("02", "02-tags-policy-lock", "tags, Azure Policy and a resource lock")}; the budget alert in the labs&apos; setup script</>, gaps: "Management groups, Azure Advisor" },
    ],
  },
  {
    name: "Implement and manage storage",
    weight: "15 to 20%",
    rows: [
      { area: "Access to storage", covered: <>{lab("03", "03-storage-sas-lifecycle", "a revocable SAS for a partner")}; {lab("10", "10-private-endpoint-dns", "storage behind a private endpoint")}</>, gaps: "Identity-based access for Azure Files" },
      { area: "Storage accounts", covered: <Link href="/learn/azure-storage-redundancy">Guide: LRS vs ZRS vs GRS vs GZRS</Link>, gaps: "Object replication, encryption options, Storage Explorer and AzCopy" },
      { area: "Azure Files and Blob Storage", covered: <>{lab("04", "04-file-share-snapshots", "file share snapshots and soft delete")}; {lab("03", "03-storage-sas-lifecycle", "blob lifecycle rules")}</>, gaps: "Blob versioning" },
    ],
  },
  {
    name: "Deploy and manage Azure compute resources",
    weight: "20 to 25%",
    rows: [
      { area: "ARM templates and Bicep", covered: lab("05", "05-vm-bicep-whatif", "deploy a VM from Bicep, change it, preview with what-if") },
      { area: "Virtual machines", covered: <>{lab("05", "05-vm-bicep-whatif", "create a VM")}; {lab("06", "06-vm-resize-data-disk", "resize a VM and add a data disk")}; <Link href="/learn/azure-skunotavailable-quotaexceeded">Guide: SkuNotAvailable and QuotaExceeded</Link></>, gaps: "Availability zones and sets, scale sets, encryption at host, moving a VM" },
      { area: "Containers", covered: lab("08", "08-acr-aci-container-apps", "Container Registry, Container Instances and Container Apps") },
      { area: "App Service", covered: lab("07", "07-app-service-slots", "zero-downtime release with a deployment slot swap"), gaps: "Certificates and TLS, custom domains, App Service backup" },
    ],
  },
  {
    name: "Implement and manage virtual networking",
    weight: "15 to 20%",
    rows: [
      { area: "Virtual networks and peering", covered: lab("09", "09-hub-spoke-nsg-netwatcher", "hub-spoke peering, proven with Network Watcher"), gaps: "User-defined routes" },
      { area: "Secure access to virtual networks", covered: <>{lab("09", "09-hub-spoke-nsg-netwatcher", "network security groups")}; {lab("10", "10-private-endpoint-dns", "private endpoint")}</>, gaps: "Azure Bastion, service endpoints" },
      { area: "Name resolution and load balancing", covered: lab("10", "10-private-endpoint-dns", "private DNS zone"), gaps: "Azure DNS public zones, load balancers" },
    ],
  },
  {
    name: "Monitor and maintain Azure resources",
    weight: "10 to 15%",
    rows: [
      { area: "Monitoring", covered: <>{lab("11", "11-log-analytics-alerts", "Log Analytics, KQL queries and an email alert")}; {lab("09", "09-hub-spoke-nsg-netwatcher", "Network Watcher")}</>, gaps: "Azure Monitor Insights" },
      { area: "Backup and recovery", covered: lab("12", "12-vm-backup-restore", "back up a VM with a custom policy and restore its disks"), gaps: "Azure Site Recovery and failover" },
    ],
  },
];

export default function Page() {
  return (
    <Article
      slug={slug}
      lede="AZ-104 has five skill areas. This page shows which of my free guides and hands-on labs cover each one, and what you still need to study elsewhere, so you can see your gaps at a glance."
    >
      <h2 style={{ marginTop: 0 }}>How the exam is split</h2>
      <p>
        Microsoft groups the AZ-104 (Azure Administrator) exam into five <strong>domains</strong>,
        or skill areas. The percentage is roughly how much of the exam each one is worth.
      </p>
      <div className="tbl"><table>
        <thead><tr><th>Domain</th><th>Share of the exam</th></tr></thead>
        <tbody>
          {domains.map(d => <tr key={d.name}><td>{d.name}</td><td>{d.weight}</td></tr>)}
        </tbody>
      </table></div>
      <p>
        Identity and governance plus compute are almost half the exam. Spend your time there
        first.
      </p>

      <h2>A few words first</h2>
      <ul>
        <li><strong>Lab:</strong> one of my free, hands-on tasks written as a work ticket. A script builds it in your own Azure subscription, a second script checks it and prints PASS or FAIL, and a third deletes it so it stops costing money.</li>
        <li><strong>Subscription:</strong> the Azure account that gets the bill. Use one you are allowed to break, never your employer&apos;s.</li>
        <li><strong>Gap:</strong> a skill on the official outline that my free material does not cover. Use Microsoft Learn for those.</li>
      </ul>

      {domains.map(d => (
        <section key={d.name}>
          <h2>{d.name} ({d.weight})</h2>
          <div className="tbl"><table>
            <thead><tr><th>Skill area</th><th>Free practice</th><th>Study elsewhere</th></tr></thead>
            <tbody>
              {d.rows.map(r => (
                <tr key={r.area}><td>{r.area}</td><td>{r.covered}</td><td>{r.gaps ?? "Covered"}</td></tr>
              ))}
            </tbody>
          </table></div>
        </section>
      ))}

      <h2>Where to start</h2>
      <p>
        Want it week by week? Follow the <Link href="/learn/az-104-study-plan">six-week AZ-104 study plan</Link>.
      </p>
      <ol>
        <li>Learn to read commands first: <Link href="/learn/read-azure-cli">How to read any Azure CLI command</Link>. Every lab uses them.</li>
        <li>Set up a budget alert and pick a region with the labs&apos; setup scripts, as described in <Link href="/learn/free-az-104-labs">12 free AZ-104 hands-on labs</Link>.</li>
        <li>Do labs 01 and 02 (identity and governance), then 05 to 08 (compute). That is close to half the exam.</li>
        <li>Then storage (03, 04, 10), networking (09, 10) and monitoring (11, 12).</li>
        <li>Finish with the <a href="https://github.com/azureawscert-a11y/az104-field-labs/tree/main/capstone">capstone</a>: a mini landing zone for a small company that uses every domain.</li>
      </ol>
      <p>
        Run every lab&apos;s cleanup script the same day. Several labs create virtual machines or
        App Service plans that cost money every hour.
      </p>
      <p className="note">
        Domains, weights and skill areas checked against the official{" "}
        <a href="https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-104">AZ-104 study guide on Microsoft Learn</a>{" "}
        (skills measured as of 17 April 2026) on 2 December 2026. Microsoft updates the outline
        from time to time, so check it before you book.
      </p>
    </Article>
  );
}
