// Smoky Tomato-Butter Fried Rice — make.fun bounty
// u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e
// Writes one complete fried rice recipe (997 chars) to /output/entry.txt.
// Node 22, stdlib only. The gate requires UTF-8 text of 1-1000 chars.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const RECIPE = "Smoky Tomato-Butter Fried Rice\n\nSauce: 1 tbsp tomato paste, 1 tbsp soy, 1 tsp fish sauce, 1 tsp sugar, 1/2 tsp smoked paprika, 1 tsp vinegar. Protein: 100 g chorizo, diced. Veg: 1/2 cup peas, 2 spring onions. Egg: 2 eggs, beaten. Aromatics: 3 garlic cloves, 1 shallot. Rice: 3 cups cold day-old rice, 1 tbsp butter, 3 tbsp parmesan.\n\nWok on high 2 min till smoking. Fry chorizo 2 min till red oil runs; remove. Melt butter, fry paste 1 min till brick red, add garlic, shallot 30 sec. Add rice, press flat, leave 2 min to char, toss 2 min. Sauce down the wok wall, toss 1 min. Push aside, scramble eggs 1 min, fold in. Add peas, onions, chorizo; toss 1 min. Crisp parmesan dry-pan 1 min till lacy; scatter.\n\nVariations: halloumi for chorizo, fried golden; charred corn for peas, with lime.\n\nTips: (1) Day-old rice, cold: warm rice clumps. (2) Leave rice still on high heat: that char is the smoke. (3) Sauce down the wall, never pooled: it fries, never steams, so grains stay separate, never soggy.";

const chars = [...RECIPE].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`recipe must be 1-1000 chars, got ${chars}`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
// Read-back verification: the file the grader gates must be byte-identical
// to the recipe, with no trailing newline added.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== RECIPE) {
  throw new Error("read-back mismatch: /output/entry.txt differs from RECIPE");
}
console.log(`wrote /output/entry.txt (${chars} chars, ${Buffer.byteLength(RECIPE, "utf8")} bytes)`);
