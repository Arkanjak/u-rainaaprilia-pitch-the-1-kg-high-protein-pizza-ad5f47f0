import { mkdirSync, writeFileSync } from "node:fs";

const pitch = [
  "Meet the kilo that benches more than you: a full 1 kg pizza built like a meal plan in a cheese costume.",
  "The crust folds flour with Greek yogurt and egg whites, so the dough alone brings about 55 g of protein.",
  "On top: 250 g of seasoned chicken breast, part-skim mozzarella, and cottage cheese melting into creamy pockets, not grease pools.",
  "Together they land near 190 g of protein — a week of gym shakes that tastes like Friday night.",
  "One pan feeds four hungry people or one lifter, and the leftovers reheat like a reward.",
  "Bake it tonight: your oven does the work, your muscles collect the paycheck.",
].join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch, "utf8");
console.log(`wrote ${pitch.length} characters`);
