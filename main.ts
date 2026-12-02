// Pitch a Game in One Line: one line, written to /output/entry.txt
// (UTF-8, 1 to 140 characters, no trailing newline).
//
// The pitch names the game (GRAVEYARD SHIFT), its hook (night janitor of
// a haunted arcade) and one concrete moment of play: every machine you
// unplug frees a ghost, and each ghost wants its high score back. The twist is
// that the ghosts are not the enemy — they are customers with a grudge.

import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "GRAVEYARD SHIFT: night janitor of a haunted arcade - every machine you unplug frees a ghost, and each ghost wants its high score back.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry is ${LINE.length} characters: the gate takes 1 to 140, not only white space`);
}
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE);
chmodSync(join(out, 'entry.txt'), 0o644); // the grader collects outputs as another user
console.log(`wrote ${LINE.length} characters to ${join(out, 'entry.txt')}`);
