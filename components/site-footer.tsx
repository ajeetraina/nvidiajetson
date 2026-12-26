import Link from "next/link";
import { site } from "@/lib/site";
import { Logo } from "./logo";

const cols = [
  { title: "Explore", links: [["Devices", "/devices/"], ["Commands", "/commands/"], ["Snippets", "/snippets/"], ["AI Models", "/models/"], ["Containers", "/containers/"]] },
  { title: "Learn", links: [["Labs", "/labs/"], ["Use Cases", "/use-cases/"], ["Benchmarks", "/benchmarks/"], ["Troubleshooting", "/troubleshooting/"]] },
  { title: "Project", links: [["How we verify", "/about/verification/"], ["About", "/about/"], ["RSS feed", "/feed.xml"], ["GitHub", site.github]] },
  { title: "Collabnix", links: [["Collabnix.com", site.collabnix], ["Community", site.community], ["Report an issue", `${site.github}/issues/new`]] },
];

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-surface">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_repeat(4,1fr)] lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <Logo />
            <span className="font-semibold">Jetson Developer Hub</span>
          </div>
          <p className="mt-3 max-w-xs text-sm text-fg-muted">{site.tagline}</p>
          <p className="mt-6 max-w-xs text-xs leading-relaxed text-fg-subtle">{site.disclaimer}</p>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-fg-subtle">{c.title}</h2>
            <ul className="mt-3 space-y-2">
              {c.links.map(([label, href]) => (
                <li key={label}>
                  <Link href={href} className="text-sm text-fg-muted hover:text-fg" {...(href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-2 px-4 py-5 text-xs text-fg-subtle sm:px-6 lg:px-8">
          <span>© {new Date().getUTCFullYear()} Collabnix. Content licensed CC BY 4.0; code MIT.</span>
          <span>Built static-first. No tracking without consent.</span>
        </div>
      </div>
    </footer>
  );
}
