import { ButtonLink } from "@/components/ui/button";
import { SearchTrigger } from "@/components/search-dialog";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="font-mono text-sm text-accent">exit 404</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight">Page not found</h1>
      <p className="mt-3 text-fg-muted">The page may have moved. Search the hub instead:</p>
      <div className="mt-6"><SearchTrigger large /></div>
      <div className="mt-6"><ButtonLink href="/" variant="secondary">Back to home</ButtonLink></div>
    </div>
  );
}
