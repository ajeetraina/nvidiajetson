import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, ShieldAlert } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CodeBlock } from "@/components/code-block";
import { EvidenceTerminal } from "@/components/terminal";
import { ValidationBadge } from "@/components/validation-badge";
import { VerificationPanel } from "@/components/verification-panel";
import { References } from "@/components/references";
import { Toc } from "@/components/toc";
import { Mdx, headingsFrom } from "@/components/mdx";
import { JsonLd } from "@/components/json-ld";
import { EditLink } from "@/components/edit-link";
import { PrevNext } from "@/components/prev-next";
import { Badge } from "@/components/ui/badge";
import { getCommands, bySlug, commandIndex, requireEvidence } from "@/lib/content";
import { pageMetadata, techArticleLd } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export const dynamicParams = false;
export function generateStaticParams() {
  return getCommands().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/commands/[slug]">) {
  const { slug } = await params;
  const c = bySlug(getCommands(), slug);
  if (!c) return {};
  return pageMetadata({
    title: `${c.data.title}: ${c.data.category} command for Jetson`,
    description: c.data.description,
    path: `/commands/${slug}/`,
    type: "article",
    published: c.data.published,
    updated: c.data.updated,
  });
}

export default async function CommandPage({ params }: PageProps<"/commands/[slug]">) {
  const { slug } = await params;
  const all = getCommands();
  const c = bySlug(all, slug);
  if (!c) notFound();
  const d = c.data;
  const idx = commandIndex();
  const pos = all.findIndex((x) => x.slug === slug);
  const prev = all[pos - 1], next = all[pos + 1];
  const bodyHeadings = headingsFrom(c.body);
  const toc = [
    ...bodyHeadings.slice(0, 1),
    { id: "syntax", title: "Syntax" },
    ...(d.options.length ? [{ id: "options", title: "Options" }] : []),
    { id: "examples", title: "Examples" },
    ...bodyHeadings.slice(1),
    { id: "compatibility", title: "Compatibility" },
    ...(d.errors.length ? [{ id: "errors", title: "Common errors" }] : []),
    { id: "safety", title: "Safety" },
    { id: "related", title: "Related & references" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Commands", href: "/commands/" }, { label: d.category, href: `/commands/?category=${encodeURIComponent(d.category)}` }, { label: d.title, href: `/commands/${slug}/` }]} />
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_260px]">
        <article className="min-w-0">
          <header>
            <div className="flex flex-wrap items-center gap-2">
              <Badge>{d.category}</Badge>
              <ValidationBadge status={d.verification.status} size="md" />
              {d.requiresSudo && <Badge className="border-warn/30 bg-warn-soft text-warn">Requires sudo</Badge>}
            </div>
            <h1 className="mt-4 font-mono text-3xl font-semibold tracking-tight sm:text-4xl">{d.title}</h1>
            <p className="mt-3 max-w-3xl text-[17px] leading-relaxed text-fg-muted">{d.description}</p>
            <p className="mt-3 text-xs text-fg-subtle">
              Published {formatDate(d.published)} · Updated {formatDate(d.updated)} · By <Link href="/about/" className="hover:text-fg">Collabnix</Link>
            </p>
          </header>

          <div className="mt-8 space-y-10">
            {bodyHeadings.length > 0 && <Mdx source={c.body.split(/^## /m).slice(0, 2).join("## ")} />}

            <section>
              <h2 id="syntax" className="mb-3 text-[1.375rem] font-semibold tracking-tight">Syntax</h2>
              <CodeBlock code={d.syntax} lang="bash" title="syntax" />
            </section>

            {d.options.length > 0 && (
              <section>
                <h2 id="options" className="mb-3 text-[1.375rem] font-semibold tracking-tight">Options</h2>
                <div className="overflow-x-auto rounded-lg border border-border bg-surface">
                  <table className="w-full text-sm">
                    <tbody>
                      {d.options.map((o) => (
                        <tr key={o.flag} className="border-b border-border last:border-0">
                          <td className="w-1/3 px-4 py-2.5 align-top font-mono text-[13px] text-fg">{o.flag}</td>
                          <td className="px-4 py-2.5 text-fg-muted">{o.description}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            <section>
              <h2 id="examples" className="mb-3 text-[1.375rem] font-semibold tracking-tight">Examples</h2>
              <div className="space-y-6">
                {d.examples.map((ex) => (
                  <div key={ex.title}>
                    <h3 className="mb-2 font-medium">{ex.title}</h3>
                    {ex.evidence ? (
                      <>
                        {ex.code.trim() !== requireEvidence(ex.evidence).command.trim() && <CodeBlock code={ex.code} lang={ex.code.trim().startsWith("services:") ? "yaml" : "bash"} className="mb-2" />}
                        <EvidenceTerminal id={ex.evidence} evidence={requireEvidence(ex.evidence)} />
                      </>
                    ) : (
                      <>
                        <CodeBlock code={ex.code} lang={ex.code.trim().startsWith("services:") ? "yaml" : "bash"} />
                        <p className="mt-2 flex items-start gap-1.5 text-xs text-fg-muted">
                          <AlertTriangle className="mt-0.5 size-3.5 shrink-0 text-warn" />
                          {ex.note ?? "Example not yet executed on our hardware: no output shown."}
                        </p>
                      </>
                    )}
                    {ex.evidence && ex.note && <p className="mt-2 text-xs text-fg-muted">{ex.note}</p>}
                  </div>
                ))}
              </div>
            </section>

            {bodyHeadings.length > 1 && <Mdx source={"## " + c.body.split(/^## /m).slice(2).join("## ")} />}

            <section>
              <h2 id="compatibility" className="mb-3 text-[1.375rem] font-semibold tracking-tight">Compatibility</h2>
              <dl className="grid gap-4 rounded-lg border border-border bg-surface p-4 text-sm sm:grid-cols-2">
                <div><dt className="text-xs font-medium uppercase tracking-wider text-fg-subtle">Documented for</dt><dd className="mt-1 text-fg-muted">{d.devices.join(", ")}</dd></div>
                <div><dt className="text-xs font-medium uppercase tracking-wider text-fg-subtle">JetPack</dt><dd className="mt-1 text-fg-muted">{d.jetpack.join(", ")}</dd></div>
                <div className="sm:col-span-2"><dt className="text-xs font-medium uppercase tracking-wider text-fg-subtle">Verified on hardware</dt><dd className="mt-1 text-fg-muted">{d.verification.status === "hardware-verified" ? `${d.verification.device}, JetPack ${d.verification.jetpack} (${d.verification.l4t ?? ""})` : "Not yet. Other devices are listed from documentation only."}</dd></div>
              </dl>
            </section>

            {d.errors.length > 0 && (
              <section>
                <h2 id="errors" className="mb-3 text-[1.375rem] font-semibold tracking-tight">Common errors</h2>
                <div className="space-y-3">
                  {d.errors.map((e) => (
                    <div key={e.error} className="rounded-lg border border-border bg-surface p-4">
                      <p className="font-mono text-[13px] text-danger">{e.error}</p>
                      <p className="mt-2 text-sm"><span className="font-medium">Cause:</span> <span className="text-fg-muted">{e.cause}</span></p>
                      <p className="mt-1 text-sm"><span className="font-medium">Fix:</span> <span className="text-fg-muted">{e.fix}</span></p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <section>
              <h2 id="safety" className="mb-3 text-[1.375rem] font-semibold tracking-tight">Safety</h2>
              <p className="flex items-start gap-2 rounded-lg border border-border bg-surface p-4 text-sm text-fg-muted">
                <ShieldAlert className="mt-0.5 size-4 shrink-0 text-accent" /> {d.safety}
              </p>
            </section>

            <section>
              <h2 id="related" className="mb-3 text-[1.375rem] font-semibold tracking-tight">Related & references</h2>
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-fg-subtle">Related commands</h3>
                  <ul className="space-y-1.5">
                    {d.related.filter((r) => idx.has(r)).map((r) => (
                      <li key={r}>
                        <Link href={`/commands/${r}/`} className="font-mono text-sm text-accent hover:underline">{idx.get(r)!.data.title}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-fg-subtle">Official references</h3>
                  <References items={d.references} />
                </div>
              </div>
            </section>
          </div>

          <PrevNext prev={prev && { href: `/commands/${prev.slug}/`, title: prev.data.title }} next={next && { href: `/commands/${next.slug}/`, title: next.data.title }} />
          <EditLink file={c.file} />
        </article>

        <div className="hidden space-y-6 lg:block">
          <div className="sticky top-24 space-y-6">
            <VerificationPanel v={d.verification} updated={d.updated} />
            <Toc items={toc} />
          </div>
        </div>
      </div>
      <div className="mt-8 lg:hidden"><VerificationPanel v={d.verification} updated={d.updated} /></div>
      <JsonLd data={techArticleLd({ title: d.title, description: d.description, path: `/commands/${slug}/`, published: d.published, updated: d.updated, about: ["NVIDIA Jetson", d.category], verification: d.verification })} />
    </div>
  );
}
