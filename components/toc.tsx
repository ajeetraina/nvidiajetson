export function Toc({ items }: { items: { id: string; title: string }[] }) {
  if (items.length < 2) return null;
  return (
    <nav aria-label="On this page" className="text-sm">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-fg-subtle">On this page</p>
      <ul className="space-y-2 border-l border-border">
        {items.map((i) => (
          <li key={i.id}>
            <a href={`#${i.id}`} className="-ml-px block border-l border-transparent pl-3 text-fg-muted hover:border-fg-subtle hover:text-fg">
              {i.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
