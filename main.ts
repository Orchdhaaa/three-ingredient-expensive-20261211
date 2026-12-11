import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Exactly three ingredients: fennel Italian sausage, seedless red grapes,
// balsamic vinegar. The trick is technique, not a fourth ingredient: roast
// until the grapes burst, then reduce the balsamic in their juices.
const line =
  "Roast fennel Italian sausage and seedless red grapes at 425°F for 25 min until grapes burst; reduce balsamic vinegar in the juices to a glossy trattoria sauce.";

if (line.includes("\n") || line.length < 1 || line.length > 160) {
  throw new Error(`entry must be one line of 1-160 characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// Clear stale contents entry by entry; never remove the output dir itself,
// which may be a mount point in the grader sandbox.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
