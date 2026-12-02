// Entry program for the make.fun bounty
// "The Seriously Upgraded Fried Rice Recipe"
// (u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e).
//
// One complete fried rice recipe from a plain bowl of cooked rice.
// The judge is a wok-seasoned food editor comparing recipes two at
// a time on deliciousness, inventiveness and beginner clarity. My
// angle is brown butter and chilli crisp: brown butter gives a nutty
// depth soy sauce alone never reaches, kecap manis caramelises at
// the wok edge, and chilli crisp adds heat and crunch. Charred
// sweetcorn adds smoky pops, and the rice is pressed flat and left
// alone so it chars instead of steaming. Everything has exact
// amounts, times and heat levels, so a beginner can follow it in
// about fifteen minutes.
//
// All this program has to do is write that recipe to entry.txt in the
// output directory the grader points at, and fail loudly if the text
// ever stops fitting the gate (empty, or over 1000 characters).
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for the output mount:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const recipe =
  "Smoky Brown-Butter Chilli-Crisp Fried Rice.\n" +
  "\n" +
  "Sauce: 1 tbsp soy, 1 tbsp kecap manis, 1 tsp oyster sauce, 1 tsp sesame oil, 1/2 tsp sugar, pinch pepper. Protein: 200 g chicken thigh, diced. Veg: 80 g sweetcorn, 60 g peas, 3 spring onions. Egg: 2 eggs. Aromatics: 4 garlic cloves, 1 tbsp ginger, 1 tbsp chilli crisp, 20 g butter.\n" +
  "\n" +
  "1. Wok on high 2 min, 1 tbsp oil, fry chicken 4 min until crisp, remove. 2. Melt butter 1 min until brown, garlic and ginger 30 sec. 3. Add 3 cups cold day-old rice, press flat, fry 2 min without stirring so it chars. 4. Pour sauce at the wok edge, toss 1 min. 5. Scramble eggs 30 sec, fold in, add peas, corn and chilli crisp, cook 2 min, top with onions.\n" +
  "\n" +
  "Variations: prawn — swap chicken for 200 g prawns, add lime zest. Veggie — swap chicken for 150 g mushrooms and 100 g tofu, add 1 tsp gochujang.\n" +
  "\n" +
  "Tips: cold day-old rice keeps grains separate. Keep the wok hot and never crowd it. Let the rice sit to char, and pour sauce at the edge so it sizzles, never soggy.";

if (recipe.length === 0 || recipe.length > 1000) {
  console.error(`Recipe must be 1-1000 characters, got ${recipe.length}.`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), recipe, "utf8");
console.log(`Wrote entry.txt (${recipe.length} characters).`);
