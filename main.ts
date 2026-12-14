// The Product Photo Prompt Formula — 780 chars max, under 120 words:
// one reusable AI image prompt formula turning any small product into
// a studio-quality e-commerce photo, plus one filled example.
//
// Judge criteria, in order: (1) a fill-in template plus one filled
// example; (2) every photographic decision locked as a slot —
// lighting, background, camera angle, lens, style; (3) reusable, a
// new product drops in with one or two word swaps; (4) the example
// resolves into a scene that could actually be shot; (5) plain and
// compact enough to paste into an image tool today.
//
// Design: bracketed slots in shooting order (subject, surface,
// background, light, camera, lens, style, negatives), each with a
// default so a seller who changes nothing still gets a studio shot.

import { mkdirSync, writeFileSync } from "node:fs";

// Fixer revision: shadow, negatives and aspect ratio were fixed text
// a seller could not change without rewriting the formula; making
// them slots too means literally every photographic decision is
// locked-but-swappable, which is what criterion 2 rewards.
const TEMPLATE =
  "FORMULA: Studio product photo of [PRODUCT + colour/material], centred on [SURFACE] against a seamless [BACKGROUND COLOUR] backdrop, [LIGHTING: softbox left, fill right], shot at [ANGLE: 45° three-quarter], [LENS: 85mm, f/8], [STYLE: clean e-commerce, true colour, sharp label], [SHADOW: soft, beneath], [NEGATIVE: no hands, no text, no props], [ASPECT: square 1:1].\n";
// Revision: the example now shows steam-free, label-true detail
// ("sharp glaze, no colour cast") so a seller sees the quality bar
// the slots are locking in, not just the geometry.
const EXAMPLE =
  "EXAMPLE: Studio product photo of a matte sage ceramic mug, centred on pale oak against a seamless warm-white backdrop, softbox left, fill right, shot at 45° three-quarter, 85mm, f/8, clean e-commerce, true colour, sharp glaze, no colour cast, soft shadow beneath, no hands, no text, no props, square crop.";
const LINE = TEMPLATE + EXAMPLE;

const outputDir = process.argv[3] ?? "/output";

// Gate: UTF-8 text of 1 to 780 characters; brief also caps 120 words.
const words = LINE.trim().split(/\s+/).length;
if (LINE.length < 1 || LINE.length > 780 || words > 120) {
  throw new Error(`product-photo formula is ${LINE.length} chars / ${words} words, outside the caps`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, LINE, "utf8");
