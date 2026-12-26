import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { ValidationBadge } from "@/components/validation-badge";
import { getCommands } from "@/lib/content";
import { commandCategories } from "@/lib/schemas";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Jetson cheat sheet: essential commands on one page",
  description: "One-page NVIDIA Jetson command cheat sheet covering system info, JetPack, GPU, power, thermals, storage and Docker, with each command's validation status. Printable.",
  path: "/cheat-sheet/",
});

export default function CheatSheet() {
  const cmds = getCommands();
  return (
    <>
      <PageHeader title="Jetson Cheat Sheet" description="Every command in the explorer, grouped by task, with the most useful invocation first. Print it or keep it open in a tab. Click any command for full documentation and real output." crumbs={[{ label: "Cheat Sheet", href: "/cheat-sheet/" }]} />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="columns-1 gap-6 md:columns-2 xl:columns-3">
          {commandCategories.map((cat) => {
            const list = cmds.filter((c) => c.data.category === cat);
            if (!list.length) return null;
            return (
              <section key={cat} className="mb-6 break-inside-avoid rounded-lg border border-border bg-surface p-4">
                <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-accent">{cat}</h2>
                <ul className="space-y-3">
                  {list.map((c) => (
                    <li key={c.slug}>
                      <div className="flex items-center justify-between gap-2">
                        <Link href={`/commands/${c.slug}/`} className="text-sm font-medium hover:text-accent">{c.data.title}</Link>
                        <ValidationBadge status={c.data.verification.status} />
                      </div>
                      <code className="mt-1 block overflow-x-auto whitespace-pre rounded bg-muted px-2 py-1 font-mono text-[12px] text-fg-muted">{c.data.examples[0].code.trim().split("\n")[0]}</code>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
    </>
  );
}
