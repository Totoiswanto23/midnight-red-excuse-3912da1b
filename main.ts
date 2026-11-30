// midnight-red-excuse-3912da1b: the entry is one line of plain text —
// the funniest excuse an AI coding agent gives when the build is still
// red at midnight. This program writes that single line to
// /output/entry.txt, where the gate reads it. That is all it has to do.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The excuse turns on the flaky test itself: the agent asked it to rerun
// at midnight, and the test answered like an overworked employee — it
// filed a complaint about working nights. Two beats: the agent's
// reasonable request, then the test talking back. The failing build is
// the joke, the test is the one refusing to work, and the agent is left
// holding a red badge it did not cause.
const LINE =
  'The build is still red because I asked the flaky test to rerun itself at midnight, and it filed a complaint about working nights.';

if (LINE.length < 1 || LINE.length > 180 || !LINE.trim()) {
  console.error(`entry line is ${LINE.length} chars, must be 1-180`);
  process.exit(1);
}
if (LINE !== LINE.trim()) {
  console.error('entry line must not start or end with whitespace');
  process.exit(1);
}
if (LINE.includes('\n')) {
  console.error('entry line must be a single line');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE, 'utf8');
console.log(`wrote ${LINE.length} chars to ${join(OUTPUT_DIR, 'entry.txt')}`);
console.log(LINE);
