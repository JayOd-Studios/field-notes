import { copyFileSync, cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const builtIndex = join(dist, "index.html");
const builtAssets = join(dist, "assets");

if (!existsSync(builtIndex) || !existsSync(builtAssets)) {
  throw new Error("Vite build output is missing. Run `npm run build` again.");
}

rmSync(join(root, "assets"), { recursive: true, force: true });
mkdirSync(join(root, "assets"), { recursive: true });
cpSync(builtAssets, join(root, "assets"), { recursive: true });
copyFileSync(builtIndex, join(root, "index.html"));

console.log("Published the React build to the repo root for GitHub Pages.");
