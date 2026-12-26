import { Github } from "@/components/icons";
import { site } from "@/lib/site";

export function EditLink({ file }: { file: string }) {
  return (
    <div className="mt-12 flex flex-wrap items-center gap-4 border-t border-border pt-6 text-sm text-fg-muted">
      <a href={`${site.github}/blob/main/${file}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-fg">
        <Github className="size-4" /> View source
      </a>
      <a href={`${site.github}/issues/new?title=${encodeURIComponent(`Correction: ${file}`)}`} target="_blank" rel="noopener noreferrer" className="hover:text-fg">
        Report a problem with this page
      </a>
    </div>
  );
}
