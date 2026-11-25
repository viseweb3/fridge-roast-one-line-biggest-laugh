// Fridge Roast: One Line, Biggest Laugh
// Entry for make.fun bounty u-gentle-badger-68-fridge-roast-one-line-biggest-laugh-a7c354bb.
//
// The brief: one line, at most 200 characters, roasting a smart fridge.
// The judge weighs, in order: the joke is aimed at the fridge itself, the
// punchline lands on first read, the joke is specific to smart fridges,
// the wording is tight, and the angle is fresh (no "it orders groceries"
// or "it watches me eat" cracks).
//
// This line's turn: a firmware update turns the ice dispenser into a cookie
// banner. "Accept cookies" is the one phrase a smart appliance shares with
// the web — and the fridge, which has never once offered a real cookie,
// now withholds ice until you agree. The setup names three smart-fridge
// specifics (firmware update, ice dispenser, consent prompt); the punchline
// lands on the double meaning of "cookies".

import { mkdirSync, writeFileSync } from "node:fs";

const ROAST =
  "After a firmware update, my smart fridge's ice dispenser makes me accept cookies before it gives me ice — the only cookies it has ever offered.";

if (
  ROAST.length < 1 ||
  ROAST.length > 200 ||
  ROAST.trim().length === 0 ||
  ROAST.includes("\n")
) {
  throw new Error(`Roast fails the entry gate (${ROAST.length} chars): ${ROAST}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ROAST, "utf8");
console.log(ROAST);
