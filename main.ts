// One-line cheeseburger recipe for make.fun's
// u-quiet-lynx-90-1758-one-line-cheeseburger-recipe-73509a27.
// Writes exactly one line, at most 160 characters, to
// /output/entry.txt. The judge compares entries two at a time and
// picks the one that sounds tastiest and closest to a classic
// McDonald's cheeseburger: quarter-pound patty, toasted sesame bun,
// molten American cheese, onion, pickles, Big Mac sauce.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const LINE =
  'Grill a quarter-pound patty until juices run, stack it on a toasted sesame bun with molten American cheese, sliced onion, pickles, and Big Mac sauce.';

if (LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(`recipe line is ${LINE.length} characters, over the 160 limit or blank`);
}
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE + '\n', 'utf8');
