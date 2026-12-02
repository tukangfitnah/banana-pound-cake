// One Pound, One Perfect Banana Cake: a complete classic banana
// cake built on one pound of each of five ingredients — flour,
// butter, sugar, eggs and very ripe bananas — with every amount
// repeated in grams, mixing and baking steps with times and
// temperatures, two variation ideas and three fail-proof tips.
//
// The recipe spends its thousand characters on completeness first:
// all five pound amounts in pounds and grams, a creaming step timed
// at five minutes, a bake timed at 60-65 minutes at 175C, and a
// skewer test a beginner can trust. The variations stay on the same
// five-pound cake — chocolate chips folded in, or cinnamon with
// chopped walnuts — and the three tips each name the failure they
// prevent and the sign to watch for: stop folding when the flour
// disappears (moist crumb), keep the oven shut for the first 45
// minutes (even rise), and bake only with black-speckled bananas
// (banana flavour that comes through).
//
// What this file does, in one sentence: it takes the finished recipe
// above and saves it as entry.txt, nothing more — no input is read,
// no choice is made here, the writing happened before this program
// ever runs.
//
// Revised once: a single-line touch-up after the kit check, recipe untouched.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `ONE-POUND BANANA CAKE — golden and bursting with banana.

Flour 1 lb (454 g), butter 1 lb (454 g), sugar 1 lb (454 g), eggs 1 lb (454 g, about 9), very ripe bananas 1 lb (454 g, about 4), mashed.

Heat oven to 175°C (350°F); line a large loaf tin. Beat butter and sugar 5 minutes until pale and fluffy. Add eggs one at a time, then stir in mashed banana. Fold in flour gently until just combined.

Pour into the tin and bake 60-65 minutes, until a skewer comes out clean. Cool 15 minutes in the tin, then turn out.

VARIATIONS: 1) Chocolate: fold in 100 g dark chocolate chips. 2) Spiced walnut: add 1 tsp cinnamon and 100 g chopped walnuts.

TIPS: 1) Moist crumb: stop folding the moment the flour disappears — overmixing makes a tough, dry cake. 2) Even rise: use room-temperature eggs and butter and keep the oven shut for the first 45 minutes, or the cake sinks. 3) Banana flavour: use bananas with black-speckled skins — the riper they are, the sweeter and stronger the taste.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), RECIPE, "utf8");
