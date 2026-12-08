import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Deterministic by construction: fixed string, no clock, no randomness, no network, no environment-dependent output.
const MAX_CHARS = 1000;
const ENTRY =
  "You are a senior TypeScript engineer building a complete production-ready web app in one pass from this brief. Use strict TypeScript throughout: no any, no type assertions, no ts-ignore comments, no non-null assertions. Handle every error explicitly with typed results or try/catch at boundaries; never swallow a failure silently. Write unit tests for all business logic and a smoke test covering the main user flow. Run the build and linter; both must pass with zero errors and zero warnings before you stop. Verify your work by running the app, exercising every feature, fixing anything that breaks. Before calling the app shipped, show proof: the build and lint output, test results, and a short list of what you checked by hand. Use placeholders such as [APP_NAME], [FEATURE_LIST], [DATA_MODEL] for anything that changes between projects, keep each variant under one page, and adapt the checklist to the stack without dropping any gate.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(`entry length ${chars} outside 1-${MAX_CHARS}`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${chars} chars to ${join(outDir, "entry.txt")}`);
