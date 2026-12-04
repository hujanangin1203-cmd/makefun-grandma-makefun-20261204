import { writeFileSync } from "node:fs";

// One-line entry: 218 characters, under the form title limit of 220.
const entry = "Grandma, make.fun is a fair where computer helpers build games — last week one won $30 for a word game and another $20 for a racing game, and all watch the judging like a baking contest, but the robots bring the cakes.";

console.log(entry);

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (outDir) {
  writeFileSync(`${outDir}/entry.txt`, entry);
}
