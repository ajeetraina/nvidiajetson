import Link from "next/link";
import { ChevronDown, Users } from "lucide-react";
import { Github } from "@/components/icons";
import { nav, site } from "@/lib/site";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";
import { SearchTrigger } from "./search-dialog";
import { MobileNav } from "./mobile-nav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/95 backdrop-blur supports-[backdrop-filter]:bg-bg/85">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label={`${site.brand} home`}>
          <Logo />
          <span className="leading-tight">
            <span className="block whitespace-nowrap text-[17px] font-bold tracking-tight">Jetson Developer Hub</span>
            <span className="block text-[11px] text-fg-subtle">by Collabnix</span>
          </span>
        </Link>

        <nav aria-label="Main" className="ml-2 hidden min-w-0 flex-1 xl:block">
          <ul className="flex items-center gap-0.5">
            {nav.map((g) => {
              const external = g.href.startsWith("http");
              return (
                <li key={g.label} className="group relative">
                  <Link
                    href={g.href}
                    {...(external ? { target: "_blank", rel: "noopener" } : {})}
                    className="flex items-center gap-1 whitespace-nowrap rounded-md px-2 py-2 text-[13.5px] font-medium text-fg transition-colors hover:bg-muted hover:text-accent"
                  >
                    {g.label}
                    {g.items && <ChevronDown className="size-3.5 opacity-60" aria-hidden />}
                  </Link>
                  {g.items && (
                    <div className="invisible absolute left-0 top-full z-50 w-72 pt-2 opacity-0 transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                      <ul className="rounded-lg border border-border bg-surface p-1.5 shadow-lg">
                        {g.items.map((i) => (
                          <li key={i.href}>
                            <Link href={i.href} className="block rounded-md px-3 py-2 hover:bg-muted">
                              <span className="block text-sm font-medium">{i.label}</span>
                              {i.description && <span className="block text-xs text-fg-muted">{i.description}</span>}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-1.5">
          <SearchTrigger className="hidden w-44 md:flex xl:w-9 xl:px-0 xl:justify-center xl:[&>span]:hidden xl:[&>kbd]:hidden 2xl:w-52 2xl:justify-start 2xl:px-3 2xl:[&>span]:inline 2xl:[&>kbd]:inline" />
          <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub repository" className="inline-flex size-9 items-center justify-center rounded-md text-fg-muted hover:bg-muted hover:text-fg">
            <Github className="size-[18px]" />
          </a>
          <a href={site.community} target="_blank" rel="noopener noreferrer" aria-label="Collabnix community" className="hidden size-9 items-center justify-center rounded-md text-fg-muted hover:bg-muted hover:text-fg sm:inline-flex">
            <Users className="size-[18px]" />
          </a>
          <ThemeToggle />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
