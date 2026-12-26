import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleLayout, H2 } from "@/components/article-layout";
import { CodeBlock } from "@/components/code-block";
import { EvidenceTerminal } from "@/components/terminal";
import { ValidationBadge } from "@/components/validation-badge";
import { References } from "@/components/references";
import { Mdx } from "@/components/mdx";
import { getTroubleshooting, bySlug, requireEvidence } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => getTroubleshooting().map((t) => ({ slug: t.slug }));

export async function generateMetadata({ params }: PageProps<"/troubleshooting/[slug]">) {
  const t = bySlug(getTroubleshooting(), (await params).slug);
  if (!t) return {};
  return pageMetadata({ title: t.data.title, description: t.data.description, path: `/troubleshooting/${t.slug}/`, type: "article", published: t.data.published, updated: t.data.updated });
}

export default async function TroublePage({ params }: PageProps<"/troubleshooting/[slug]">) {
  const { slug } = await params;
  const all = getTroubleshooting();
  const t = bySlug(all, slug);
  if (!t) notFound();
  const d = t.data;
  return (
    <ArticleLayout
      crumbs={[{ label: "Troubleshooting", href: "/troubleshooting/" }, { label: d.title, href: `/troubleshooting/${slug}/` }]}
      title={d.title} description={d.description} verification={d.verification} published={d.published} updated={d.updated}
      path={`/troubleshooting/${slug}/`} file={t.file} about={["Troubleshooting"]}
      toc={[{ id: "error", title: "Error message" }, { id: "causes", title: "Possible causes" }, { id: "diagnose", title: "Diagnose" }, { id: "solutions", title: "Solutions" }, ...(d.prevention.length ? [{ id: "prevention", title: "Prevention" }] : []), { id: "references", title: "References" }]}
    >
      <section>
        <H2 id="error">Error message</H2>
        <pre className="overflow-x-auto rounded-lg border border-danger/30 bg-danger-soft px-4 py-3 font-mono text-[13px] text-danger">{d.error}</pre>
        <p className="mt-2 text-sm text-fg-muted"><span className="font-medium text-fg">Affected:</span> {d.affected.join(", ")}</p>
      </section>
      <Mdx source={t.body} />
      <section>
        <H2 id="causes">Possible causes</H2>
        <ul className="list-disc space-y-1.5 pl-5 text-fg-muted">{d.causes.map((c) => <li key={c}>{c}</li>)}</ul>
      </section>
      <section>
        <H2 id="diagnose">Diagnose</H2>
        <div className="space-y-5">
          {d.diagnostics.map((x) => (
            <div key={x.title}>
              <h3 className="mb-2 font-medium">{x.title}</h3>
              {x.evidence ? <EvidenceTerminal id={x.evidence} evidence={requireEvidence(x.evidence)} /> : <CodeBlock code={x.code} />}
            </div>
          ))}
        </div>
      </section>
      <section>
        <H2 id="solutions">Solutions</H2>
        <ol className="space-y-6">
          {d.solutions.map((s, i) => (
            <li key={s.title} className="rounded-lg border border-border bg-surface p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-semibold">{i + 1}. {s.title}</h3>
                <ValidationBadge status={s.status} />
              </div>
              <p className="mt-2 text-sm text-fg-muted">{s.detail}</p>
              {s.evidence ? <div className="mt-3"><EvidenceTerminal id={s.evidence} evidence={requireEvidence(s.evidence)} /></div> : s.code && <div className="mt-3"><CodeBlock code={s.code} /></div>}
            </li>
          ))}
        </ol>
      </section>
      {d.prevention.length > 0 && (
        <section><H2 id="prevention">Prevention</H2><ul className="list-disc space-y-1.5 pl-5 text-fg-muted">{d.prevention.map((p) => <li key={p}>{p}</li>)}</ul></section>
      )}
      <section>
        <H2 id="references">References</H2>
        <References items={d.references} />
        {d.related.length > 0 && (
          <ul className="mt-4 space-y-1 text-sm">{d.related.map((r) => { const x = bySlug(all, r); return x ? <li key={r}><Link className="text-accent hover:underline" href={`/troubleshooting/${r}/`}>{x.data.title}</Link></li> : null; })}</ul>
        )}
      </section>
    </ArticleLayout>
  );
}
