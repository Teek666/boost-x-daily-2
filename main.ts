// Boost X entry runner: hands POSTS.json from the bot directory to the
// output directory, byte for byte. Nothing it writes is scored; the house
// reads the post list from the submitted repository itself.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR ?? here;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const source = join(botDir, "POSTS.json");
if (!existsSync(source)) {
  console.error(`POSTS.json not found in bot directory: ${botDir}`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, join(outputDir, "POSTS.json"));
