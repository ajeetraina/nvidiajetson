import Link from "next/link";
import { Breadcrumbs, type Crumb } from "./breadcrumbs";
import { ValidationBadge } from "./validation-badge";
import { VerificationPanel } from "./verification-panel";
import { Toc } from "./toc";
import { JsonLd } from "./json-ld";
import { EditLink } from "./edit-link";
import { PrevNext } from "./prev-next";
import { Badge } from "./ui/badge";
import type { Verification } from "@/lib/schemas";
import { techArticleLd } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

type L = { href: string; title: string } | undefined;

export function ArticleLayout({
  crumbs, title, description, badges = [], verification, published, updated, path, file, toc = [], about = [], prev, next, mono = false, children, aside,
}: {
  crumbs: Crumb[]; title: string; description: string; badges?: string[]; verification: Verification; published: string; updated: string;
  path: string; file: string; toc?: { id: string; title: string }[]; about?: string[]; prev?: L; next?: L; mono?: boolean; children: React.ReactNode; aside?: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={crumbs} />
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_260px]">
        <article className="min-w-0">
          <header>
            <div className="flex flex-wrap items-center gap-2">
              {badges.map((b) => <Badge key={b}>{b}</Badge>)}
              <ValidationBadge status={verification.status} size="md" />
            </div>
            <h1 className={`mt-4 text-3xl font-semibold tracking-tight sm:text-4xl ${mono ? "font-mono" : ""}`}>{title}</h1>
            <p className="mt-3 max-w-3xl text-[17px] leading-relaxed text-fg-muted">{description}</p>
            <p className="mt-3 text-xs text-fg-subtle">
              Published {formatDate(published)} · Updated {formatDate(updated)} · By <Link href="/about/" className="hover:text-fg">Collabnix</Link>
            </p>
          </header>
          <div className="mt-8 space-y-10">{children}</div>
          <PrevNext prev={prev} next={next} />
          <EditLink file={file} />
        </article>
        <div className="hidden lg:block">
          <div className="sticky top-24 space-y-6">
            <VerificationPanel v={verification} updated={updated} />
            {aside}
            <Toc items={toc} />
          </div>
        </div>
      </div>
      <div className="mt-8 lg:hidden"><VerificationPanel v={verification} updated={updated} /></div>
      <JsonLd data={techArticleLd({ title, description, path, published, updated, about: ["NVIDIA Jetson", ...about], verification })} />
    </div>
  );
}

export function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return <h2 id={id} className="mb-3 text-[1.375rem] font-semibold tracking-tight">{children}</h2>;
}
