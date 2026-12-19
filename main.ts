import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Velvet Espresso Vanilla
750 ml water; 18 g medium-roast coffee beans, lightly cracked; 1 vanilla pod, split/scraped (or 2 tsp extract); 5 g cocoa nibs; 2 orange-peel strips (5 cm, no pith); 1 cracked cardamom pod; 1/2 cinnamon stick; 1 tsp brown sugar; pinch salt.
1) Toast beans, cocoa, cardamom dry, medium-low, 90 seconds, shaking: fragrant, not smoking. 2) Add water, orange, cinnamon, sugar, salt; bare simmer, never boil. 3) Add vanilla; simmer uncovered 20 min (extract: stir in off heat). 4) Lowest heat up to 3 h, adding 200 ml hot water every 45 min; never unattended; discard. Room only; not for drinking/skin.
Scent: orange-cardamom sparkle over espresso crema and cocoa, melting into vanilla custard, soft caramel and dry cinnamon wood. Balanced, plush luxury; neither note dominates.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, entry, "utf8");
console.log(entry.length);
