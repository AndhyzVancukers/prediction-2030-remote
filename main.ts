// The Funniest 2030 Prediction in One Line
//
// One wholesome, realistic prediction about ordinary life in 2030,
// written to /output/entry.txt. The joke is the gap between how
// capable every appliance around us will be and the one small
// household mystery no amount of automation ever solves.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const prediction =
  "By 2030 my fridge will order groceries and my car will park itself, " +
  "but I'll still be the only one who can find the TV remote.";

// The gate wants UTF-8 text of 1 to 160 characters, not only white
// space. Fail loudly here rather than ship an invalid entry.
if (prediction.length < 1 || prediction.length > 160) {
  throw new Error(
    `entry is ${prediction.length} characters, outside 1..160`,
  );
}
if (prediction.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if (prediction.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), prediction + "\n", "utf8");
console.log(prediction);
console.log(`(${prediction.length} characters)`);
