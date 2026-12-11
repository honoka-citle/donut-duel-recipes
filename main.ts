// Entry for the make.fun bounty "Donut Duel: Recipes Go Head to Head".
// Writes the recipe text to entry.txt in the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = [
  "Brown-Butter Miso Donuts. Dough: 250g flour, 40g sugar, 7g instant",
  "yeast, 120ml warm milk, 1 egg, 40g browned butter, pinch of salt.",
  "Knead 8 minutes, rise 1 hour, roll 1.5cm thick, cut rings, proof 30",
  "minutes. Fry at 175C, 60-90 seconds per side, until deep gold. Glaze:",
  "100g powdered sugar, 1 tbsp white miso, 2 tbsp milk, 1 tsp honey -",
  "whisk smooth, dip warm donuts, finish with toasted sesame. The miso",
  "does what salt does, but rounder: caramel depth, a savory hum under",
  "the sweetness, and a crust that stays crisp. Serve within the hour,",
  "ideally to someone who thinks donuts are simple.",
].join(" ");

function main(): void {
  // `||` rather than `??` so an empty MAKEFUN_OUTPUT_DIR also falls back.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), recipe + "\n", "utf8");
}

main();
