import { notFound } from "next/navigation";
import { Clock, Cpu, GraduationCap } from "lucide-react";
import { ArticleLayout, H2 } from "@/components/article-layout";
import { Mdx, headingsFrom } from "@/components/mdx";
import { getLabs, bySlug } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => getLabs().map((l) => ({ slug: l.slug }));

export async function generateMetadata({ params }: PageProps<"/labs/[slug]">) {
  const l = bySlug(getLabs(), (await params).slug);
  if (!l) return {};
  return pageMetadata({ title: `Lab: ${l.data.title}`, description: l.data.description, path: `/labs/${l.slug}/`, type: "article", published: l.data.published, updated: l.data.updated });
}

export default async function LabPage({ params }: PageProps<"/labs/[slug]">) {
  const { slug } = await params;
  const all = getLabs();
  const l = bySlug(all, slug);
  if (!l) notFound();
  const d = l.data;
  const siblings = all.filter((x) => x.data.path === d.path);
  const i = siblings.indexOf(l);
  return (
    <ArticleLayout
      crumbs={[{ label: "Labs", href: "/labs/" }, { label: d.title, href: `/labs/${slug}/` }]}
      title={d.title} description={d.description} badges={[d.path, d.difficulty]} verification={d.verification}
      published={d.published} updated={d.updated} path={`/labs/${slug}/`} file={l.file} about={[d.path]}
      toc={[{ id: "overview", title: "Overview" }, ...headingsFrom(l.body)]}
      prev={siblings[i - 1] && { href: `/labs/${siblings[i - 1].slug}/`, title: siblings[i - 1].data.title }}
      next={siblings[i + 1] && { href: `/labs/${siblings[i + 1].slug}/`, title: siblings[i + 1].data.title }}
    >
      <section>
        <H2 id="overview">Overview</H2>
        <div className="grid gap-4 rounded-lg border border-border bg-surface p-5 md:grid-cols-2">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-fg-subtle">You will learn to</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-fg-muted">{d.objectives.map((o) => <li key={o}>{o}</li>)}</ul>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-fg-subtle">Prerequisites</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-fg-muted">{d.prerequisites.map((o) => <li key={o}>{o}</li>)}</ul>
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-fg-muted md:col-span-2">
            <span className="inline-flex items-center gap-1.5"><Clock className="size-4" /> {d.duration}</span>
            <span className="inline-flex items-center gap-1.5"><GraduationCap className="size-4" /> {d.difficulty}</span>
            <span className="inline-flex items-center gap-1.5"><Cpu className="size-4" /> {d.execution === "real-hardware" ? "Real hardware: outputs captured on a physical device" : "Simulated: not run on hardware"}</span>
          </div>
        </div>
      </section>
      <Mdx source={l.body} />
    </ArticleLayout>
  );
}
