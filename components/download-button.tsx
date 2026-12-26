"use client";
import { Download } from "lucide-react";

export function DownloadButton({ text, filename }: { text: string; filename: string }) {
  return (
    <button
      type="button"
      onClick={() => {
        const url = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
        const a = Object.assign(document.createElement("a"), { href: url, download: filename });
        a.click();
        URL.revokeObjectURL(url);
      }}
      className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-2 py-1 text-xs text-term-fg/80 hover:bg-white/10 hover:text-term-fg"
      aria-label={`Download ${filename}`}
    >
      <Download className="size-3.5" /> Download
    </button>
  );
}
