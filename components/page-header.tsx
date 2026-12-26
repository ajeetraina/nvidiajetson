import { Breadcrumbs, type Crumb } from "./breadcrumbs";

export function PageHeader({ title, description, crumbs, children }: { title: string; description: string; crumbs: Crumb[]; children?: React.ReactNode }) {
  return (
    <header className="border-b border-border bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Breadcrumbs items={crumbs} />
        <h1 className="text-3xl font-semibold tracking-tight sm:text-[2.125rem]">{title}</h1>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-fg-muted">{description}</p>
        {children}
      </div>
    </header>
  );
}
