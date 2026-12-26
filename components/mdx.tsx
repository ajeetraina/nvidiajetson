import { evaluate } from "@mdx-js/mdx";
import remarkGfm from "remark-gfm";
import * as runtime from "react/jsx-runtime";
import Link from "next/link";
import { isValidElement, type ReactNode } from "react";
import { CodeBlock } from "./code-block";
import { EvidenceTerminal } from "./terminal";
import { requireEvidence } from "@/lib/content";

function Pre({ children }: { children?: ReactNode }) {
  if (isValidElement<{ className?: string; children?: string }>(children)) {
    const lang = children.props.className?.replace("language-", "") ?? "text";
    return <CodeBlock code={String(children.props.children ?? "")} lang={lang} />;
  }
  return <pre>{children}</pre>;
}

function Evidence({ id }: { id: string }) {
  return <EvidenceTerminal id={id} evidence={requireEvidence(id)} />;
}

function A({ href = "", children }: { href?: string; children?: ReactNode }) {
  if (href.startsWith("/")) return <Link href={href}>{children}</Link>;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
const text = (n: ReactNode): string =>
  typeof n === "string" ? n : Array.isArray(n) ? n.map(text).join("") : isValidElement<{ children?: ReactNode }>(n) ? text(n.props.children) : "";

export async function Mdx({ source }: { source: string }) {
  if (!source.trim()) return null;
  const { default: Content } = await evaluate(source, { ...runtime, baseUrl: import.meta.url, remarkPlugins: [remarkGfm] });
  return (
    <div className="prose-hub">
      <Content
        components={{
          pre: Pre,
          a: A,
          Evidence,
          h2: ({ children }: { children?: ReactNode }) => <h2 id={slugify(text(children))}>{children}</h2>,
          h3: ({ children }: { children?: ReactNode }) => <h3 id={slugify(text(children))}>{children}</h3>,
        }}
      />
    </div>
  );
}

export function headingsFrom(source: string) {
  return [...source.matchAll(/^##\s+(.+)$/gm)].map((m) => ({ id: slugify(m[1].trim()), title: m[1].trim() }));
}
export { slugify };
