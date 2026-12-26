import { z } from "zod";

export const validationStatuses = [
  "hardware-verified",
  "documentation-verified",
  "experimental",
  "not-yet-tested",
  "deprecated",
] as const;
export type ValidationStatus = (typeof validationStatuses)[number];

export const statusLabel: Record<ValidationStatus, string> = {
  "hardware-verified": "Hardware Verified",
  "documentation-verified": "Documentation Verified",
  experimental: "Experimental",
  "not-yet-tested": "Not Yet Tested",
  deprecated: "Deprecated",
};

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "use YYYY-MM-DD");
const reference = z.object({ title: z.string(), url: z.url() });

/** Evidence ids look like "jetson-agx-thor/2026-12-26/tegrastats" and map to evidence/<id>.json */
export const evidenceId = z.string().regex(/^[a-z0-9-]+\/\d{4}-\d{2}-\d{2}\/[a-z0-9-]+$/);

export const verificationSchema = z
  .object({
    status: z.enum(validationStatuses),
    device: z.string().optional(),
    jetpack: z.string().optional(),
    l4t: z.string().optional(),
    cuda: z.string().optional(),
    tested: isoDate.optional(),
    evidence: z.array(evidenceId).default([]),
    author: z.string().default("collabnix"),
    reviewer: z.string().optional(),
    scope: z.string().optional(),
  })
  .refine((v) => v.status !== "hardware-verified" || (v.evidence.length > 0 && v.device && v.tested), {
    message: "hardware-verified requires device, tested date and at least one evidence id",
  });
export type Verification = z.infer<typeof verificationSchema>;

export const commandCategories = [
  "System information",
  "GPU",
  "CUDA",
  "JetPack",
  "Docker",
  "Networking",
  "Storage",
  "Memory",
  "Power management",
  "Thermal monitoring",
  "Camera",
  "Multimedia",
  "AI inference",
  "Troubleshooting",
] as const;

export const commandSchema = z.object({
  title: z.string(),
  description: z.string().min(50).max(170),
  command: z.string(),
  category: z.enum(commandCategories),
  syntax: z.string(),
  options: z.array(z.object({ flag: z.string(), description: z.string() })).default([]),
  examples: z
    .array(z.object({ title: z.string(), code: z.string(), evidence: evidenceId.optional(), note: z.string().optional() }))
    .min(1),
  devices: z.array(z.string()).min(1),
  jetpack: z.array(z.string()).min(1),
  requiresSudo: z.boolean().default(false),
  safety: z.string(),
  errors: z.array(z.object({ error: z.string(), cause: z.string(), fix: z.string() })).default([]),
  related: z.array(z.string()).default([]),
  references: z.array(reference).min(1),
  verification: verificationSchema,
  published: isoDate,
  updated: isoDate,
  featured: z.boolean().default(false),
});
export type CommandFrontmatter = z.infer<typeof commandSchema>;

export const deviceSchema = z.object({
  title: z.string(),
  description: z.string().min(50).max(170),
  family: z.enum(["Thor", "Orin", "Xavier", "Nano", "TX"]),
  lifecycle: z.enum(["current", "legacy", "end-of-life"]),
  order: z.number(),
  specs: z.array(z.object({ label: z.string(), value: z.string() })),
  jetpack: z.array(z.string()),
  maxJetpack: z.string(),
  useCases: z.array(z.string()),
  onHand: z.boolean().default(false),
  lifecycleNote: z.string().optional(),
  references: z.array(reference).min(1),
  verification: verificationSchema,
  published: isoDate,
  updated: isoDate,
});
export type DeviceFrontmatter = z.infer<typeof deviceSchema>;

export const modelSchema = z.object({
  title: z.string(),
  description: z.string().min(50).max(170),
  kind: z.enum(["LLM runtime", "Model family", "Speech", "Vision", "Framework", "Robotics", "Agents", "Inference SDK"]),
  frameworks: z.array(z.string()),
  sizes: z.array(z.string()).default([]),
  minMemoryGb: z.number().optional(),
  quantizations: z.array(z.string()).default([]),
  license: z.string(),
  results: z
    .array(
      z.object({
        device: z.string(),
        jetpack: z.string(),
        configuration: z.string(),
        status: z.enum(validationStatuses),
        outcome: z.enum(["works", "partial", "fails"]).optional(),
        evidence: evidenceId.optional(),
        note: z.string().optional(),
      }),
    )
    .default([]),
  references: z.array(reference).min(1),
  verification: verificationSchema,
  published: isoDate,
  updated: isoDate,
});
export type ModelFrontmatter = z.infer<typeof modelSchema>;

export const containerSchema = z.object({
  title: z.string(),
  description: z.string().min(50).max(170),
  image: z.string(),
  tag: z.string(),
  category: z.enum(["Local LLMs", "Computer vision", "Robotics", "AI agents", "Inference servers", "Development environments", "Monitoring", "Edge Kubernetes"]),
  architectures: z.array(z.string()),
  size: z.string().optional(),
  pull: z.string(),
  run: z.string(),
  compose: z.string().optional(),
  gpu: z.string(),
  env: z.array(z.object({ name: z.string(), description: z.string() })).default([]),
  source: z.url(),
  related: z.array(z.string()).default([]),
  references: z.array(reference).min(1),
  verification: verificationSchema,
  published: isoDate,
  updated: isoDate,
});
export type ContainerFrontmatter = z.infer<typeof containerSchema>;

export const snippetSchema = z.object({
  title: z.string(),
  description: z.string().min(50).max(170),
  language: z.enum(["python", "bash", "cpp", "cuda", "dockerfile", "yaml", "compose", "ros2"]),
  filename: z.string(),
  /** Inline code, or codeFile: a file in content/snippets/ (preferred when the snippet is executed as evidence). */
  code: z.string().optional(),
  codeFile: z.string().optional(),
  dependencies: z.array(z.string()).default([]),
  devices: z.array(z.string()).min(1),
  run: z.string(),
  expected: z.string().optional(),
  evidence: evidenceId.optional(),
  related: z.array(z.string()).default([]),
  verification: verificationSchema,
  published: isoDate,
  updated: isoDate,
});
export const snippetSchemaRefined = snippetSchema.refine((s) => Boolean(s.code || s.codeFile), "snippet needs code or codeFile");
export type SnippetFrontmatter = z.infer<typeof snippetSchema>;

export const troubleshootingSchema = z.object({
  title: z.string(),
  description: z.string().min(50).max(170),
  error: z.string(),
  affected: z.array(z.string()).min(1),
  causes: z.array(z.string()).min(1),
  diagnostics: z.array(z.object({ title: z.string(), code: z.string(), evidence: evidenceId.optional() })).min(1),
  solutions: z.array(z.object({ title: z.string(), code: z.string().optional(), detail: z.string(), status: z.enum(validationStatuses), evidence: evidenceId.optional() })).min(1),
  prevention: z.array(z.string()).default([]),
  related: z.array(z.string()).default([]),
  references: z.array(reference).min(1),
  verification: verificationSchema,
  published: isoDate,
  updated: isoDate,
});
export type TroubleshootingFrontmatter = z.infer<typeof troubleshootingSchema>;

export const labSchema = z.object({
  title: z.string(),
  description: z.string().min(50).max(170),
  path: z.string(),
  order: z.number(),
  duration: z.string(),
  difficulty: z.enum(["Beginner", "Intermediate", "Advanced"]),
  objectives: z.array(z.string()).min(1),
  prerequisites: z.array(z.string()).default([]),
  execution: z.enum(["real-hardware", "simulated"]),
  verification: verificationSchema,
  published: isoDate,
  updated: isoDate,
});
export type LabFrontmatter = z.infer<typeof labSchema>;

export const evidenceSchema = z.object({
  schema: z.literal("evidence/v1"),
  id: z.string(),
  title: z.string(),
  command: z.string(),
  expectExit: z.array(z.number()),
  exitCode: z.number(),
  status: z.enum(["passed", "failed"]),
  durationMs: z.number(),
  testedAt: z.string(),
  context: z.record(z.string(), z.string()),
  stdout: z.string(),
  stderr: z.string(),
  notes: z.string().nullable(),
});
export type Evidence = z.infer<typeof evidenceSchema>;
