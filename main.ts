// The Product Photo Prompt Formula
// Idea: lock every photographic decision once, so a seller only ever
// swaps the product (and optionally one prop). Nothing else is rewritten,
// which is what makes the same formula work for the next listing too.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const entry = [
  "FORMULA (swap brackets only):",
  "'Studio e-commerce photo, [colour+material+product] + [one small prop],",
  "centred, 75% square frame, even margins,",
  "[seamless pale background contrasting product],",
  "lighting: diffused softbox 45° left-above, bounce card right,",
  "eye-level 3/4 angle, 85mm lens f/8, minimal premium style,",
  "sharp, true colour, legible label, soft contact shadow,",
  "no hands/watermark/clutter.'",
  "EXAMPLE:",
  "'Studio e-commerce photo, matte sage ceramic mug (handle right)",
  "+ folded linen napkin, centred, 75% square frame, even margins,",
  "seamless warm-white background,",
  "lighting: diffused softbox 45° left-above, bounce card right,",
  "eye-level 3/4 angle, 85mm lens f/8, minimal premium style,",
  "sharp glaze, true colour, soft contact shadow,",
  "no hands/watermark/clutter.'",
].join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", { mode: 0o644 });
chmodSync("/output/entry.txt", 0o644); // umask can mask the create mode
console.log(entry);
console.log(`chars=${entry.length} words=${entry.split(/\s+/).length}`);
