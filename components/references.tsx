import { ExternalLink } from "lucide-react";

export function References({ items }: { items: { title: string; url: string }[] }) {
  return (
    <ul className="space-y-2 text-sm">
      {items.map((r) => (
        <li key={r.url}>
          <a href={r.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-start gap-1.5 text-accent hover:underline">
            <ExternalLink className="mt-0.5 size-3.5 shrink-0" /> {r.title}
          </a>
        </li>
      ))}
    </ul>
  );
}
