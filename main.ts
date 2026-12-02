// The Midnight Toast Recipe Contest
// Entry: Midnight Roti Bakar — chocolate sprinkles + salty cheddar pull
// on one butter-fried slice, finished with condensed milk.
// One slice of bread, four ordinary pantry ingredients, one pan, two minutes.

import { mkdirSync, writeFileSync } from "node:fs";

const recipe =
  "Midnight Roti Bakar: butter one thick slice of white bread on both sides " +
  "and fry it in a dry hot pan until golden and crisp. Heap on a handful of " +
  "chocolate sprinkles and a thick blanket of grated cheddar, fold the " +
  "toast in half, and press down with a spatula until the cheese stretches and the " +
  "chocolate melts into it. Finish with a thin drizzle of condensed milk, " +
  "cut on the diagonal, and eat it standing at the stove while the cheese " +
  "still pulls.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`Wrote ${recipe.length} characters to /output/entry.txt`);
