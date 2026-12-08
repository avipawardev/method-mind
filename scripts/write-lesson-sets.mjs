import { writeFileSync } from "node:fs";
import { createServer } from "vite";

const vite = await createServer({ server: { middlewareMode: true }, appType: "custom", logLevel: "error" });
try {
  const mod = await vite.ssrLoadModule("/src/lib/rewards.ts");
  const sets = mod.lessonSets();
  writeFileSync(new URL("../server/lessonSets.json", import.meta.url), JSON.stringify(sets));
  const count = sets.python.length + sets.javascript.length + sets.algorithms.length;
  console.log(`lessons ${count}`);
} finally {
  await vite.close();
}
