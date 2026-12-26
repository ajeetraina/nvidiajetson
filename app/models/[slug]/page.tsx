import { notFound } from "next/navigation";
import { ArticleLayout, H2 } from "@/components/article-layout";
import { References } from "@/components/references";
import { ValidationBadge } from "@/components/validation-badge";
import { Mdx, headingsFrom } from "@/components/mdx";
import { getModels, bySlug } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;
// Detail pages exist only for entries with written content and results (no thin pages).
export const generateStaticParams = () => getModels().filter((m) => m.body.trim()).map((m) => ({ slug: m.slug }));

export async function generateMetadata({ params }: PageProps<"/models/[slug]">) {
  const m = bySlug(getModels(), (await params).slug);
  if (!m) return {};
  return pageMetadata({ title: `Does ${m.data.title} run on Jetson Thor?`, description: m.data.description, path: `/models/${m.slug}/`, type: "article", published: m.data.published, updated: m.data.updated });
}

export default async function ModelPage({ params }: PageProps<"/models/[slug]">) {
  const { slug } = await params;
  const m = bySlug(getModels(), slug);
  if (!m || !m.body.trim()) notFound();
  const d = m.data;
  return (
    <ArticleLayout
      crumbs={[{ label: "AI Models", href: "/models/" }, { label: d.title, href: `/models/${slug}/` }]}
      title={`Does ${d.title} run on Jetson Thor?`}
      description={d.description}
      badges={[d.kind]}
      verification={d.verification}
      published={d.published}
      updated={d.updated}
      path={`/models/${slug}/`}
      file={m.file}
      about={[d.title, ...d.frameworks]}
      toc={[{ id: "results", title: "Results" }, ...headingsFrom(m.body), { id: "references", title: "References" }]}
    >
      <section>
        <H2 id="results">Results</H2>
        <div className="overflow-x-auto rounded-lg border border-border bg-surface">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-border text-left text-[11px] uppercase tracking-wider text-fg-subtle"><th className="px-4 py-2.5">Device</th><th className="px-4 py-2.5">JetPack</th><th className="px-4 py-2.5">Configuration</th><th className="px-4 py-2.5">Result</th></tr></thead>
            <tbody>
              {d.results.map((r, i) => (
                <tr key={i} className="border-b border-border last:border-0 align-top">
                  <td className="px-4 py-3">{r.device}</td>
                  <td className="px-4 py-3">{r.jetpack}</td>
                  <td className="px-4 py-3 text-fg-muted">{r.configuration}{r.note && <span className="mt-1 block text-xs">{r.note}</span>}</td>
                  <td className="px-4 py-3"><ValidationBadge status={r.status} />{r.outcome && <span className="mt-1 block text-xs font-medium">{r.outcome === "works" ? "GPU works" : r.outcome === "fails" ? "No GPU" : "Partial"}</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-fg-subtle">License: {d.license}</p>
      </section>
      <Mdx source={m.body} />
      <section><H2 id="references">References</H2><References items={d.references} /></section>
    </ArticleLayout>
  );
}
