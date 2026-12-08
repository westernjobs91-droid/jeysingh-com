import Link from "next/link";
import Article, { articleMetadata } from "@/components/Article";
import Explain from "@/components/Explain";
import Cmd from "@/components/Cmd";
import VmErrorFlow from "@/components/VmErrorFlow";

const slug = "azure-skunotavailable-quotaexceeded";
export const metadata = articleMetadata(slug);

export default function Page() {
  return (
    <Article
      slug={slug}
      lede="Your Azure VM will not create, and the error says SkuNotAvailable or QuotaExceeded. Neither one means you did something wrong. One is about the size you picked, the other is about your limit. Here is how to tell them apart and find a region and size that works."
    >
      <h2 style={{ marginTop: 0 }}>The short answer</h2>
      <div className="tbl"><table>
        <thead><tr><th>Error code</th><th>What it means</th><th>Fix</th></tr></thead>
        <tbody>
          <tr><td><code>SkuNotAvailable</code></td><td>That VM size is not offered to your subscription in that region (or zone) right now.</td><td>Pick another size or another region. Check first with <code>az vm list-skus</code>.</td></tr>
          <tr><td><code>QuotaExceeded</code> (or <code>OperationNotAllowed</code> with &ldquo;quota limits&rdquo;)</td><td>The VM would take you over your vCPU limit in that region.</td><td>Pick a smaller size, delete VMs you do not need, or request more quota. Check first with <code>az vm list-usage</code>.</td></tr>
        </tbody>
      </table></div>
      <p>
        Brand-new subscriptions hit both all the time. When I tested a new Pay-As-You-Go
        subscription for my{" "}
        <Link href="/learn/free-az-104-labs">free AZ-104 labs</Link>, Canada Central refused every
        small lab size, while Canada East accepted <code>Standard_D2als_v6</code>. So the fix is
        often just a different region.
      </p>

      <h2>A few words first</h2>
      <ul>
        <li><strong>Region:</strong> a geographic area with Azure datacenters, for example Canada Central (Toronto) or Canada East (Quebec City).</li>
        <li><strong>VM size:</strong> how much power a virtual machine (VM) gets, for example <code>Standard_B2s</code>. Azure also calls a size a <strong>SKU</strong> (stock keeping unit: &ldquo;which version of the product&rdquo;).</li>
        <li><strong>vCPU:</strong> a virtual processor core. The <code>2</code> in <code>Standard_B2s</code> means 2 vCPUs.</li>
        <li><strong>VM family:</strong> sizes that share hardware, for example the B family (cheap, for light work) or the D family (general purpose).</li>
        <li><strong>Quota:</strong> the most vCPUs your subscription may use at once, counted per region. There is a total for the region and a separate limit for each family. New subscriptions start low.</li>
        <li><strong>Azure Cloud Shell:</strong> a terminal in your browser. Click the <code>&gt;_</code> button at the top of the Azure portal and choose <strong>Bash</strong>. You are already signed in, and the <code>az</code> commands below work from any folder.</li>
      </ul>
      <VmErrorFlow />

      <h2>What the errors look like</h2>
      <p>Here is a real SkuNotAvailable message, posted by a user on Microsoft Q&amp;A:</p>
      <Cmd lines={[
        "The requested VM size for resource 'Following SKUs have failed for Capacity",
        "Restrictions: Standard_D4s_v5' is currently not available in location 'westeurope'.",
        "Please try another size or deploy to a different location or different zone.",
        "See https://aka.ms/azureskunotavailable for details. (Code: SkuNotAvailable)",
      ]} />
      <p>
        The words to spot are the <strong>size</strong> (<code>Standard_D4s_v5</code>) and the{" "}
        <strong>location</strong> (<code>westeurope</code>). That pair is the problem, not your
        command.
      </p>
      <p>A quota error looks like this (the example from Microsoft Learn):</p>
      <Cmd lines={[
        "Code=OperationNotAllowed",
        "Message=Operation results in exceeding quota limits of Core.",
        "Maximum allowed: 4, Current in use: 4, Additional requested: 2.",
      ]} />
      <p>
        The code can also read <code>QuotaExceeded</code>, with the words &ldquo;Current
        Limit&rdquo;, &ldquo;Current Usage&rdquo; and &ldquo;Additional Required&rdquo;. Same
        meaning: in use plus requested is more than allowed. Here, 4 + 2 = 6, and only 4 are allowed.
      </p>

      <h2>Step 1: see which sizes you can use</h2>
      <p>This only reads. It changes nothing.</p>
      <Explain
        lines={["az vm list-skus --location centralus --size Standard_D --all --output table"]}
        parts={[
          { code: "az", kind: "tool", says: "The Azure CLI. Every Azure command starts with it." },
          { code: "vm", kind: "what", says: "What you are working on: virtual machines." },
          { code: "list-skus", kind: "act", says: "The action: list the VM sizes (SKUs) in a region, and any restrictions on them." },
          { code: "--location centralus", kind: "flag", says: "Which region to check (short form: -l). Put your own region here, for example canadacentral." },
          { code: "--size Standard_D", kind: "flag", says: "Only sizes whose name starts with this (short form: -s). Part of a name is fine. Without it you get hundreds of rows." },
          { code: "--all", kind: "flag", says: "Also show sizes you cannot use. Without it, Azure hides restricted sizes, so you never see why one is missing." },
          { code: "--output table", kind: "flag", says: "Print rows and columns instead of JSON (short form: -o table)." },
        ]}
        say="Azure, in virtual machines: list every size starting with Standard_D in Central US, including the ones I can't use, as a table."
      />
      <p>It can take half a minute. You see something like this (example output from Microsoft Learn):</p>
      <Cmd lines={[
        "ResourceType     Locations    Name               Zones    Restrictions",
        "---------------  -----------  --------------     -------  --------------",
        "virtualMachines  centralus    Standard_D1        1        None",
        "virtualMachines  centralus    Standard_D11       1        None",
        "virtualMachines  centralus    Standard_D11_v2    1,2,3    None",
        "virtualMachines  centralus    Standard_D16ds_v4  1,2,3    NotAvailableForSubscription, type: Zone,",
        "                                                          locations: centralus, zones: 1,2,3",
      ]} />
      <p><strong>Guess first:</strong> which size in that table would fail with SkuNotAvailable? Run the command for your own region before you open the answer.</p>
      <details className="answer">
        <summary>Show the answer</summary>
        <p>
          <code>Standard_D16ds_v4</code>. Its Restrictions column says{" "}
          <code>NotAvailableForSubscription</code> in zones 1, 2 and 3. Every row that says{" "}
          <code>None</code> is open to you. The Zones column lists the availability zones (separate
          datacenters in the region) where the size exists.
        </p>
      </details>

      <h2>Step 2: check your quota</h2>
      <p>This only reads too.</p>
      <Explain
        lines={['az vm list-usage --location "West US" --output table']}
        parts={[
          { code: "az vm", kind: "what", says: "The Azure CLI, working on virtual machines." },
          { code: "list-usage", kind: "act", says: "The action: list how much of each limit you are using in one region." },
          { code: '--location "West US"', kind: "flag", says: "Which region. The quotes keep the two words together; westus without a space works too." },
          { code: "--output table", kind: "flag", says: "Print it as a table." },
        ]}
        say="Azure, show me how much of my VM limits I am using in West US, as a table."
      />
      <Cmd lines={[
        "Name                                      CurrentValue    Limit",
        "----------------------------------------  --------------  -------",
        "Availability Sets                         0               2500",
        "Total Regional vCPUs                      0               100",
        "Virtual Machines                          0               25000",
        "Virtual Machine Scale Sets                0               2500",
        "Dedicated vCPUs                           0               3000",
        "Cloud Services                            0               2500",
        "Total Regional Low-priority vCPUs         0               100",
        "Standard BS Family vCPUs                  0               100",
        "...",
      ]} />
      <p>
        <strong>CurrentValue</strong> is what you use now. <strong>Limit</strong> is your quota.
        A new VM needs room in two rows: <strong>Total Regional vCPUs</strong> and its family row.{" "}
        <code>Standard_B2s</code> (2 vCPUs) needs 2 free in <strong>Standard BS Family vCPUs</strong>.
        A family row showing a Limit of <code>0</code> means you cannot create that family here at all.
      </p>

      <h2>Step 3: ask Azure before you build</h2>
      <p>
        <code>--validate</code> runs Azure&apos;s checks (is the size offered? is there quota?)
        and creates nothing. It needs a resource group (a folder for resources) to check against,
        so make a test one first. This creates an empty group, which costs nothing:
      </p>
      <Explain
        lines={["az group create --name rg-sizecheck --location canadaeast --output none"]}
        parts={[
          { code: "az group", kind: "what", says: "The Azure CLI, working on resource groups." },
          { code: "create", kind: "act", says: "Make a new one." },
          { code: "--name rg-sizecheck", kind: "flag", says: "What to call it (short form: -n). rg- is a common start for resource group names." },
          { code: "--location canadaeast", kind: "flag", says: "The region you want to test (short form: -l)." },
          { code: "--output none", kind: "flag", says: "Print nothing if it works. You get your prompt back." },
        ]}
        say="Azure, create an empty resource group called rg-sizecheck in Canada East, and don't print anything."
      />
      <Explain
        lines={[
          "az vm create -g rg-sizecheck -n vm-check \\",
          "  --image Ubuntu2204 --size Standard_B2ats_v2 \\",
          "  --admin-username azureuser --generate-ssh-keys \\",
          "  --validate",
        ]}
        parts={[
          { code: "az vm create", kind: "act", says: "Normally: build a VM. With --validate on the end, only check it." },
          { code: "-g rg-sizecheck", kind: "flag", says: "In which resource group (short for --resource-group). The region comes from the group." },
          { code: "-n vm-check", kind: "flag", says: "A name for the VM (short for --name). Nothing is built, so any name is fine." },
          { code: "--image Ubuntu2204", kind: "flag", says: "Which operating system: Ubuntu Linux 22.04." },
          { code: "--size Standard_B2ats_v2", kind: "flag", says: "The size you want to test. This one is about 1 US cent an hour." },
          { code: "--admin-username azureuser", kind: "flag", says: "The user you would sign in as. A Linux VM needs one." },
          { code: "--generate-ssh-keys", kind: "flag", says: "Use your SSH key (a key pair used instead of a password), or make one if you have none." },
          { code: "--validate", kind: "flag", says: "The important part: check everything, create nothing." },
          { code: "\\", kind: "other", says: "Not part of Azure. It tells the terminal \"this command continues on the next line\"." },
        ]}
        say="Azure, check whether you would let me build a small Ubuntu VM of size Standard_B2ats_v2 in rg-sizecheck, but don't build it."
      />
      <p>
        If Azure would accept it, the command ends with no line starting <code>ERROR</code>{" "}
        (you may see a note about SSH key files). If not, you get the same SkuNotAvailable or
        quota error as above, for free. Try the next size or region until it passes. Then delete
        the test group. This <strong>deletes</strong> the group and everything in it:
      </p>
      <Explain
        lines={["az group delete --name rg-sizecheck --yes --no-wait"]}
        parts={[
          { code: "az group delete", kind: "act", says: "Delete a resource group and everything inside it. There is no undo." },
          { code: "--name rg-sizecheck", kind: "flag", says: "Which group. Check the name twice." },
          { code: "--yes", kind: "flag", says: "Do not ask \"Are you sure?\" (short form: -y)." },
          { code: "--no-wait", kind: "flag", says: "Give me my prompt back now; Azure finishes deleting in the background." },
        ]}
        say="Azure, delete the group rg-sizecheck, don't ask me to confirm, and don't make me wait."
      />

      <h2>Step 4: fix it</h2>
      <ul>
        <li><strong>SkuNotAvailable:</strong> choose a size with <code>None</code> under Restrictions, or another region. More quota does not help here. If you really need that exact size there, Microsoft Learn says to send a SKU request to Azure Support.</li>
        <li><strong>QuotaExceeded:</strong> choose a smaller size, delete VMs you no longer need, or ask for more. In the portal, open <strong>Subscriptions</strong>, select yours, then <strong>Usage + quotas</strong> and <strong>Request increase</strong> (you can also search the portal for <strong>Quotas</strong> and choose <strong>Compute</strong>). Ask for a small amount, for example 4 vCPUs of one B or D family in one region.</li>
      </ul>

      <h2>The shortcut for my labs</h2>
      <p>
        My free lab repo has a script that runs Step 3 for you, size by size, cheapest first,
        across a list of regions. In Cloud Shell, get the repo and go into its folder (the script
        only works from there):
      </p>
      <Explain
        lines={[
          "git clone https://github.com/azureawscert-a11y/az104-field-labs.git",
          "cd az104-field-labs",
          "bash tools/check-region.sh",
        ]}
        parts={[
          { code: "git clone <url>", kind: "act", says: "Download a copy of the repo from GitHub into a new folder called az104-field-labs." },
          { code: "cd az104-field-labs", kind: "other", says: "Change directory: go into that folder. Type pwd to check where you are." },
          { code: "bash", kind: "tool", says: "Run a script with the Bash shell." },
          { code: "tools/check-region.sh", kind: "val", says: "The script, inside the tools folder of the repo." },
        ]}
        say="Copy the labs to my Cloud Shell, go into the folder, and run the region checker."
      />
      <p>
        It prints <code>==&gt;</code> and a region name for each region it tries, then the reason
        a size failed or <code>VMs: OK</code>. When it finds one, it prints{" "}
        <code>Saved to</code> with the region and size, and every lab uses them from then on. It
        makes a test group and removes it when it ends.
      </p>

      <h2>If something goes wrong</h2>
      <div className="tbl"><table>
        <thead><tr><th>You see</th><th>What to do</th></tr></thead>
        <tbody>
          <tr><td><code>bash: az: command not found</code></td><td>You are not in Cloud Shell (or the CLI is not installed). Open Cloud Shell from the portal.</td></tr>
          <tr><td><code>ERROR: Please run &apos;az login&apos; to setup account.</code></td><td>You are signed out. Run <code>az login</code>.</td></tr>
          <tr><td><code>AllocationFailed</code></td><td>Azure has no free hardware of that size there at this moment. Retry later, or use another size or region.</td></tr>
          <tr><td><code>RequestDisallowedByAzure</code> and &ldquo;not accepting new customers&rdquo;</td><td>That region is closed to new subscriptions. Use another region.</td></tr>
          <tr><td>list-skus shows <code>None</code> but create still fails</td><td>Capacity changes by the hour. Try another zone, size or region, and run <code>--validate</code> again.</td></tr>
        </tbody>
      </table></div>

      <h2>What AZ-104 asks</h2>
      <p>
        Expect a scenario: a deployment fails, which error tells you to change the size or region
        (SkuNotAvailable), and which tells you to request a quota increase (QuotaExceeded). See
        where VM sizes sit in the exam on the{" "}
        <Link href="/learn/az-104-study-map">AZ-104 domain map</Link>, and if the commands feel
        new, read <Link href="/learn/read-azure-cli">how to read any Azure CLI command</Link>.
      </p>
      <p className="note">
        Commands and error text checked on 8 December 2026 against Microsoft Learn:{" "}
        <a href="https://learn.microsoft.com/en-us/azure/azure-resource-manager/troubleshooting/error-sku-not-available">Resolve errors for SKU not available</a>,{" "}
        <a href="https://learn.microsoft.com/en-us/azure/azure-resource-manager/troubleshooting/error-resource-quota">Resolve errors for resource quotas</a>{" "}
        and the <a href="https://learn.microsoft.com/en-us/cli/azure/vm">az vm reference</a> (Azure CLI 2.94).
      </p>
    </Article>
  );
}
