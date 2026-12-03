import Link from "next/link";
import Article, { articleMetadata } from "@/components/Article";
import CommandAnatomy from "@/components/CommandAnatomy";
import Explain from "@/components/Explain";

const slug = "read-azure-cli";
export const metadata = articleMetadata(slug);

export default function Page() {
  return (
    <Article
      slug={slug}
      lede="Azure has thousands of commands. You do not memorize them. You learn the one sentence they all follow, then you read them like English."
    >
      <h2 style={{ marginTop: 0 }}>A few words first</h2>
      <ul>
        <li><strong>Azure CLI:</strong> Microsoft&apos;s command-line tool for Azure. Every command starts with <code>az</code>.</li>
        <li><strong>Azure Cloud Shell:</strong> a terminal inside the Azure portal, opened with the <code>&gt;_</code> button at the top. It already has the Azure CLI and is already signed in, so it is the easiest place to start.</li>
        <li><strong>Resource group:</strong> a folder in Azure that holds related things (a VM, its disk, its network) so you can manage or delete them together.</li>
        <li><strong>Flag:</strong> a word starting with dashes, like <code>--name</code>. Think of it as a question the command asks you. The word after it is your answer.</li>
      </ul>

      <h2>The pattern</h2>
      <p>
        Every command is the same sentence: <strong>az</strong>, then <strong>what</strong> you
        are working on, then the <strong>action</strong>, then the <strong>details</strong>.
        Pick a tab below and read each one out loud.
      </p>
      <div style={{ maxWidth: "720px", margin: "1.5rem 0 2rem" }}><CommandAnatomy /></div>

      <h2>Details come in pairs</h2>
      <p>A detail is a question and your answer. Most questions also have a short form, so these two lines do exactly the same thing:</p>
      <Explain
        lines={[
          "az vm show --resource-group rg-app --name vm-web01",
          "az vm show -g rg-app -n vm-web01",
        ]}
        parts={[
          { code: "az", kind: "tool", says: "The Azure CLI." },
          { code: "vm", kind: "what", says: "What you are working on: virtual machines." },
          { code: "show", kind: "act", says: "The action: show the details of one. Read only." },
          { code: "--resource-group / -g", kind: "flag", says: "Asks: in which resource group? -g is the short form." },
          { code: "rg-app", kind: "val", says: "Your answer. rg- is a common naming habit for resource groups." },
          { code: "--name / -n", kind: "flag", says: "Asks: which one? -n is the short form." },
          { code: "vm-web01", kind: "val", says: "Your answer: the VM's name." },
        ]}
        say="Azure, in virtual machines: show me vm-web01 in the resource group rg-app."
      />

      <h2>Stuck? Ask the command</h2>
      <p>Add <code>--help</code> after any part of a command and Azure lists what can come next. Nothing is changed.</p>
      <Explain
        lines={[
          "az network --help",
          "az network vnet --help",
          "az network vnet create --help",
        ]}
        parts={[
          { code: "az network", kind: "what", says: "Everything about networking." },
          { code: "vnet", kind: "what", says: "One step deeper: virtual networks." },
          { code: "create", kind: "act", says: "One step deeper again: the create action." },
          { code: "--help", kind: "flag", says: "Show the choices at this level, with examples. The first line lists what lives under network, the second what you can do with a VNet, the third every question create can ask." },
        ]}
        say="Azure, what can I do here, and what will you ask me?"
      />

      <h2>Make the answer readable</h2>
      <p>By default Azure answers in JSON, a structured text format that is easy for programs and hard for people. Two flags fix that:</p>
      <Explain
        lines={["az vm list --output table"]}
        parts={[
          { code: "az vm list", kind: "act", says: "List every VM you can see. Read only." },
          { code: "--output", kind: "flag", says: "Asks: in what format? -o is the short form." },
          { code: "table", kind: "val", says: "Your answer: rows and columns instead of JSON." },
        ]}
        say="Azure, list my VMs as a table."
      />
      <Explain
        lines={['az vm list --query "[].name" --output tsv']}
        parts={[
          { code: "az vm list", kind: "act", says: "List every VM. Read only." },
          { code: "--query", kind: "flag", says: "Asks: which part of the answer do you want?" },
          { code: '"[].name"', kind: "val", says: "Your answer: from every item in the list ([]), give me only its name. The quotes keep it as one piece." },
          { code: "--output tsv", kind: "flag", says: "Plain text, no quotes or brackets: one name per line." },
        ]}
        say="Azure, give me just the names of my VMs, one per line."
      />
      <p>
        When a command creates something, look for <code>&quot;provisioningState&quot;: &quot;Succeeded&quot;</code>{" "}
        in the answer. That line means Azure built it.
      </p>

      <h2>PowerShell says the same thing</h2>
      <p>
        Azure PowerShell is the other command-line tool for Azure. It flips the order: the
        action comes first, as a verb, then <code>Az</code> and the thing. Its questions start
        with one dash instead of two.
      </p>
      <Explain
        lines={[
          "az group create --name rg-lab --location canadacentral",
          "New-AzResourceGroup -Name rg-lab -Location canadacentral",
        ]}
        parts={[
          { code: "az group create", kind: "act", says: "Azure CLI: in resource groups, create one." },
          { code: "New-AzResourceGroup", kind: "act", says: "PowerShell: New (the action) + Az + ResourceGroup (the thing). Same job." },
          { code: "--name / -Name", kind: "flag", says: "Asks: called what? Answer: rg-lab." },
          { code: "--location / -Location", kind: "flag", says: "Asks: in which region? Answer: canadacentral (Canada Central)." },
        ]}
        say="Azure, create a resource group called rg-lab in Canada Central."
      />

      <h2>Try it</h2>
      <p>Open Azure Cloud Shell and read each command before you run it. None of them changes anything.</p>
      <Explain
        lines={["az account show --output table"]}
        parts={[
          { code: "az account", kind: "what", says: "Your Azure subscription: the account that gets the bill." },
          { code: "show", kind: "act", says: "Show which subscription you are using right now. Read only." },
          { code: "--output table", kind: "flag", says: "As a table." },
        ]}
        say="Azure, which subscription am I working in?"
      />
      <Explain
        lines={["az group list --output table"]}
        parts={[
          { code: "az group", kind: "what", says: "Resource groups." },
          { code: "list", kind: "act", says: "List all of them in this subscription. Read only." },
          { code: "--output table", kind: "flag", says: "As a table." },
        ]}
        say="Azure, list my resource groups."
      />
      <Explain
        lines={["az vm list-skus --location canadacentral --size Standard_B --output table"]}
        parts={[
          { code: "az vm", kind: "what", says: "Virtual machines." },
          { code: "list-skus", kind: "act", says: "List the VM sizes (SKUs) your subscription can use in a region. Read only. It replaces the older az vm list-sizes, which Microsoft has deprecated." },
          { code: "--location canadacentral", kind: "flag", says: "Only this region. Without it, the CLI downloads every region and is slow." },
          { code: "--size Standard_B", kind: "flag", says: "Only sizes whose name starts like this: the small, cheap B series." },
          { code: "--output table", kind: "flag", says: "As a table. A size missing from the list is not available to you there. Add --all to also see the blocked ones, with the reason in the Restrictions column." },
        ]}
        say="Azure, which small B-series VM sizes can I use in Canada Central?"
      />

      <h2>Where to go next</h2>
      <p>
        You can now read every command in the{" "}
        <Link href="/learn/free-az-104-labs">12 free AZ-104 hands-on labs</Link>, and see how the
        exam is split in the <Link href="/learn/az-104-study-map">AZ-104 domain map</Link>. The
        full version of this lesson is Chapter 2 of the AZ-104 Field Guide, which is in the free
        sample.
      </p>
      <p className="note">
        Commands checked against the{" "}
        <a href="https://learn.microsoft.com/en-us/cli/azure/vm?view=azure-cli-latest">Azure CLI reference on Microsoft Learn</a>{" "}
        on 2 December 2026, including the deprecation of <code>az vm list-sizes</code> in favour of{" "}
        <code>az vm list-skus</code>.
      </p>
    </Article>
  );
}
