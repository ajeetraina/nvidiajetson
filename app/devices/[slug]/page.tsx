import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleLayout, H2 } from "@/components/article-layout";
import { DeviceArt } from "@/components/device-art";
import { References } from "@/components/references";
import { Mdx, headingsFrom } from "@/components/mdx";
import { ValidationBadge } from "@/components/validation-badge";
import { getDevices, getCommands, bySlug } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => getDevices().map((d) => ({ slug: d.slug }));

export async function generateMetadata({ params }: PageProps<"/devices/[slug]">) {
  const d = bySlug(getDevices(), (await params).slug);
  if (!d) return {};
  return pageMetadata({ title: `${d.data.title}: specs, JetPack support and guides`, description: d.data.description, path: `/devices/${d.slug}/`, type: "article", published: d.data.published, updated: d.data.updated });
}

export default async function DevicePage({ params }: PageProps<"/devices/[slug]">) {
  const { slug } = await params;
  const all = getDevices();
  const d = bySlug(all, slug);
  if (!d) notFound();
  const v = d.data;
  const i = all.indexOf(d);
  const verifiedCommands = v.onHand ? getCommands().filter((c) => c.data.verification.status === "hardware-verified") : [];
  return (
    <ArticleLayout
      crumbs={[{ label: "Devices", href: "/devices/" }, { label: v.title, href: `/devices/${slug}/` }]}
      title={v.title}
      description={v.description}
      badges={[v.lifecycle === "current" ? "Current" : v.lifecycle === "legacy" ? "Legacy" : "End of life", `Up to JetPack ${v.maxJetpack}`]}
      verification={v.verification}
      published={v.published}
      updated={v.updated}
      path={`/devices/${slug}/`}
      file={d.file}
      about={[v.title]}
      toc={[{ id: "specifications", title: "Specifications" }, ...headingsFrom(d.body), ...(verifiedCommands.length ? [{ id: "verified", title: "Verified on this device" }] : []), { id: "references", title: "References" }]}
      prev={all[i - 1] && { href: `/devices/${all[i - 1].slug}/`, title: all[i - 1].data.title }}
      next={all[i + 1] && { href: `/devices/${all[i + 1].slug}/`, title: all[i + 1].data.title }}
    >
      <section>
        <div className="grid items-center gap-6 rounded-xl border border-border bg-muted p-6 md:grid-cols-[1fr_1.2fr]">
          <DeviceArt family={v.family} legacy={v.lifecycle !== "current"} />
          <div>
            <H2 id="specifications">Specifications</H2>
            <dl className="divide-y divide-border text-sm">
              {v.specs.map((s) => (
                <div key={s.label} className="flex gap-4 py-2">
                  <dt className="w-32 shrink-0 text-fg-subtle">{s.label}</dt>
                  <dd className="text-fg">{s.value}</dd>
                </div>
              ))}
              <div className="flex gap-4 py-2"><dt className="w-32 shrink-0 text-fg-subtle">JetPack</dt><dd>{v.jetpack.join(", ")}</dd></div>
              <div className="flex gap-4 py-2"><dt className="w-32 shrink-0 text-fg-subtle">Typical uses</dt><dd className="text-fg-muted">{v.useCases.join(", ")}</dd></div>
            </dl>
            {v.lifecycleNote && <p className="mt-3 text-xs text-fg-muted">{v.lifecycleNote}</p>}
            <p className="mt-2 text-[11px] text-fg-subtle">Schematic illustration, not a product photograph.</p>
          </div>
        </div>
      </section>
      <Mdx source={d.body} />
      {verifiedCommands.length > 0 && (
        <section>
          <H2 id="verified">Verified on this device</H2>
          <ul className="grid gap-2 sm:grid-cols-2">
            {verifiedCommands.map((c) => (
              <li key={c.slug}>
                <Link href={`/commands/${c.slug}/`} className="flex items-center justify-between gap-2 rounded-md border border-border bg-surface px-3 py-2 text-sm hover:border-accent-ring">
                  <span className="font-mono">{c.data.title}</span>
                  <ValidationBadge status="hardware-verified" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      <section>
        <H2 id="references">References</H2>
        <References items={v.references} />
      </section>
    </ArticleLayout>
  );
}
