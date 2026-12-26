import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleLayout, H2 } from "@/components/article-layout";
import { CodeBlock } from "@/components/code-block";
import { EvidenceTerminal } from "@/components/terminal";
import { Mdx } from "@/components/mdx";
import { getSnippets, bySlug, snippetCode, requireEvidence, commandIndex } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => getSnippets().map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: PageProps<"/snippets/[slug]">) {
  const s = bySlug(getSnippets(), (await params).slug);
  if (!s) return {};
  return pageMetadata({ title: `${s.data.title} (Jetson snippet)`, description: s.data.description, path: `/snippets/${s.slug}/`, type: "article", published: s.data.published, updated: s.data.updated });
}

export default async function SnippetPage({ params }: PageProps<"/snippets/[slug]">) {
  const { slug } = await params;
  const s = bySlug(getSnippets(), slug);
  if (!s) notFound();
  const d = s.data;
  const code = snippetCode(d);
  const idx = commandIndex();
  return (
    <ArticleLayout
      crumbs={[{ label: "Snippets", href: "/snippets/" }, { label: d.title, href: `/snippets/${slug}/` }]}
      title={d.title} description={d.description} badges={[d.language]} verification={d.verification}
      published={d.published} updated={d.updated} path={`/snippets/${slug}/`} file={s.file} about={[d.language]}
      toc={[{ id: "code", title: "Code" }, { id: "run", title: "Run it" }, ...(d.evidence ? [{ id: "output", title: "Output on Jetson Thor" }] : [])]}
    >
      <section>
        <H2 id="code">Code</H2>
        <CodeBlock code={code} lang={d.language} filename={d.filename} />
        <p className="mt-2 text-xs text-fg-muted">
          Dependencies: {d.dependencies.join(", ") || "none"} · <a className="text-accent hover:underline" href={`${site.github}/blob/main/${d.codeFile ? `content/snippets/${d.codeFile}` : s.file}`} target="_blank" rel="noopener noreferrer">GitHub source</a>
        </p>
      </section>
      <section>
        <H2 id="run">Run it</H2>
        <CodeBlock code={d.run} />
        {d.expected && <p className="mt-2 text-sm text-fg-muted"><span className="font-medium text-fg">Expected:</span> <code className="font-mono text-[13px]">{d.expected}</code></p>}
      </section>
      {d.evidence && (
        <section>
          <H2 id="output">Output on Jetson Thor</H2>
          <EvidenceTerminal id={d.evidence} evidence={requireEvidence(d.evidence)} />
        </section>
      )}
      <Mdx source={s.body} />
      {d.related.length > 0 && (
        <ul className="flex flex-wrap gap-2">{d.related.filter((r) => idx.has(r)).map((r) => <li key={r}><Link className="rounded border border-border px-2 py-1 font-mono text-sm hover:border-accent-ring" href={`/commands/${r}/`}>{idx.get(r)!.data.title}</Link></li>)}</ul>
      )}
    </ArticleLayout>
  );
}
