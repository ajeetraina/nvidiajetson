import { codeToHtml } from "shiki";
import { CopyButton } from "./copy-button";
import { DownloadButton } from "./download-button";
import { cn } from "@/lib/utils";

const langMap: Record<string, string> = { compose: "yaml", ros2: "python", shell: "bash", sh: "bash", cuda: "cpp" };

export async function CodeBlock({
  code,
  lang = "bash",
  title,
  filename,
  className,
}: {
  code: string;
  lang?: string;
  title?: string;
  filename?: string;
  className?: string;
}) {
  const trimmed = code.replace(/\n+$/, "");
  const html = await codeToHtml(trimmed, {
    lang: langMap[lang] ?? lang,
    themes: { light: "github-light", dark: "github-dark" },
    defaultColor: false,
  });
  return (
    <div className={cn("not-prose overflow-hidden rounded-lg border border-border bg-term-bg", className)}>
      <div className="flex items-center justify-between gap-2 border-b border-white/10 px-3 py-1.5">
        <span className="truncate font-mono text-xs text-term-fg/60">{title ?? filename ?? lang}</span>
        <div className="flex items-center gap-1.5">
          {filename && <DownloadButton text={trimmed} filename={filename} />}
          <CopyButton text={trimmed} />
        </div>
      </div>
      <div
        className="code-dark overflow-x-auto px-4 py-3 font-mono text-[13px] leading-relaxed [&_.shiki]:!bg-transparent [&_span]:![color:var(--shiki-dark)]"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}
