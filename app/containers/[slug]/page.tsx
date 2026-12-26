import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleLayout, H2 } from "@/components/article-layout";
import { CodeBlock } from "@/components/code-block";
import { References } from "@/components/references";
import { Mdx, headingsFrom } from "@/components/mdx";
import { getContainers, bySlug, commandIndex } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => getContainers().map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: PageProps<"/containers/[slug]">) {
  const c = bySlug(getContainers(), (await params).slug);
  if (!c) return {};
  return pageMetadata({ title: `${c.data.title} container on Jetson`, description: c.data.description, path: `/containers/${c.slug}/`, type: "article", published: c.data.published, updated: c.data.updated, noindex: c.data.verification.status === "not-yet-tested" });
}

export default async function ContainerPage({ params }: PageProps<"/containers/[slug]">) {
  const { slug } = await params;
  const c = bySlug(getContainers(), slug);
  if (!c) notFound();
  const d = c.data;
  const idx = commandIndex();
  return (
    <ArticleLayout
      crumbs={[{ label: "Containers", href: "/containers/" }, { label: d.title, href: `/containers/${slug}/` }]}
      title={d.title} description={d.description} badges={[d.category]} verification={d.verification}
      published={d.published} updated={d.updated} path={`/containers/${slug}/`} file={c.file} about={["Docker", d.image]}
      toc={[{ id: "image", title: "Image" }, { id: "pull-run", title: "Pull and run" }, ...(d.compose ? [{ id: "compose", title: "Docker Compose" }] : []), ...headingsFrom(c.body), { id: "related", title: "Related" }]}
    >
      <section>
        <H2 id="image">Image</H2>
        <dl className="grid gap-3 rounded-lg border border-border bg-surface p-4 text-sm sm:grid-cols-2">
          <div><dt className="text-xs text-fg-subtle">Image</dt><dd className="font-mono">{d.image}</dd></div>
          <div><dt className="text-xs text-fg-subtle">Tag</dt><dd className="font-mono">{d.tag}</dd></div>
          <div><dt className="text-xs text-fg-subtle">Architectures</dt><dd>{d.architectures.join(", ")}</dd></div>
          {d.size && <div><dt className="text-xs text-fg-subtle">Size</dt><dd>{d.size}</dd></div>}
          <div className="sm:col-span-2"><dt className="text-xs text-fg-subtle">GPU configuration</dt><dd className="text-fg-muted">{d.gpu}</dd></div>
          <div className="sm:col-span-2"><dt className="text-xs text-fg-subtle">Source</dt><dd><a className="text-accent hover:underline" href={d.source} target="_blank" rel="noopener noreferrer">{d.source}</a></dd></div>
        </dl>
        {d.env.length > 0 && (
          <table className="mt-4 w-full text-sm"><tbody>
            {d.env.map((e) => <tr key={e.name} className="border-b border-border"><td className="py-2 pr-4 font-mono text-[13px]">{e.name}</td><td className="py-2 text-fg-muted">{e.description}</td></tr>)}
          </tbody></table>
        )}
      </section>
      <section>
        <H2 id="pull-run">Pull and run</H2>
        <div className="space-y-3">
          <CodeBlock code={d.pull} title="pull" />
          <CodeBlock code={d.run} title="run" />
        </div>
      </section>
      {d.compose && <section><H2 id="compose">Docker Compose</H2><CodeBlock code={d.compose} lang="yaml" filename="compose.yaml" /></section>}
      <Mdx source={c.body} />
      <section>
        <H2 id="related">Related</H2>
        <ul className="flex flex-wrap gap-2">{d.related.filter((r) => idx.has(r)).map((r) => <li key={r}><Link className="rounded border border-border px-2 py-1 font-mono text-sm hover:border-accent-ring" href={`/commands/${r}/`}>{idx.get(r)!.data.title}</Link></li>)}</ul>
        <div className="mt-6"><References items={d.references} /></div>
      </section>
    </ArticleLayout>
  );
}
