import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `Velvet Espresso Simmer Pot (room scent only)
Ingredients: 750 ml water; 30 g coffee beans, lightly cracked; 1 vanilla pod, split and scraped (or 2 tsp extract); 1 tbsp dark brown sugar; 1 tsp cocoa nibs; 3 green cardamom pods, bruised; 1 strip orange peel, 5 cm, no pith; 1 pinch sea salt.
Method: 1) Put everything except extract, if using, in a small pan. 2) Bring just to a boil, then drop to the gentlest simmer (lazy bubbles, never rolling). 3) Simmer uncovered 45-60 min, adding 100 ml hot water every 20 min so it never dries out. 4) If using extract, stir in at minute 40. Never leave unattended.
Scent: warm espresso folded into creamy vanilla, edged with caramel, cocoa and a whisper of orange-cardamom, like a quiet luxury cafe at dusk. Room only: do not drink or put on skin.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe + "\n", "utf8");
console.log(`chars=${(recipe + "\n").length}`);
