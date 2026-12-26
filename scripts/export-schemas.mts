// Writes JSON Schema files to schemas/ from the zod definitions in lib/schemas.ts,
// so editors and external tools can validate content frontmatter.
import { writeFileSync, mkdirSync } from "node:fs";
import { z } from "zod";
import * as s from "../lib/schemas.ts";

mkdirSync("schemas", { recursive: true });
const map = {
  command: s.commandSchema,
  device: s.deviceSchema,
  model: s.modelSchema,
  container: s.containerSchema,
  snippet: s.snippetSchema,
  troubleshooting: s.troubleshootingSchema,
  lab: s.labSchema,
  evidence: s.evidenceSchema,
};
for (const [name, schema] of Object.entries(map)) {
  writeFileSync(`schemas/${name}.schema.json`, JSON.stringify(z.toJSONSchema(schema, { io: "input", unrepresentable: "any" }), null, 2) + "\n");
}
console.log(`Wrote ${Object.keys(map).length} schemas to schemas/`);
