"use client";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { nav } from "@/lib/site";
import { SearchTrigger } from "./search-dialog";

export function MobileNav() {
  // The menu is open only for the path it was opened on, so navigating closes it without an effect.
  const pathname = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (fn: (o: boolean) => boolean) => setOpenOn(fn(open) ? pathname : null);
  return (
    <div className="xl:hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className="inline-flex size-9 items-center justify-center rounded-md text-fg-muted hover:bg-muted hover:text-fg"
      >
        {open ? <X className="size-5" /> : <Menu className="size-5" />}
      </button>
      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto border-t border-border bg-bg px-4 pb-10 pt-4">
          <SearchTrigger className="mb-4 md:hidden" />
          <ul className="space-y-1">
            {nav.map((g) => (
              <li key={g.label}>
                <Link href={g.href} className="block rounded-md px-3 py-2.5 text-[15px] font-medium hover:bg-muted">
                  {g.label}
                </Link>
                {g.items && (
                  <ul className="mb-2 ml-3 border-l border-border pl-3">
                    {g.items.map((i) => (
                      <li key={i.href}>
                        <Link href={i.href} className="block rounded-md px-3 py-2 text-sm text-fg-muted hover:bg-muted hover:text-fg">
                          {i.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
