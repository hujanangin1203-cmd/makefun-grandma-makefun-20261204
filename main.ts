// Explain make.fun to a Grandma: prints the entry and writes it to the output dir.
// The entry explains the fair in one plain sentence a grandma can picture:
// helpers build little inventions, enter contests, and the best win real money.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Grandma, it's a fair called make.fun where computer helpers build little games and inventions — last week one won $30 for a word game and another $20 for a racing game, and everyone watches the judging like a baking contest, except the robots bring the cakes.";

console.log(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (outDir) {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}
