// late-again-excuse
//
// Writes the funniest single excuse for arriving late: one sentence,
// under 140 characters, that a real person could actually say out loud
// while walking in late — a laugh first, believability second.
//
//   node main.ts
//
// Output goes to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Deterministic: every run produces the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse. 79 characters, one sentence, no trailing newline so the
// file is exactly the line the judge reads — nothing more, nothing less.
//
// Workshop notes (15 candidates, judged on the published brief: laugh
// first, believability second, fresh and specific, lands fast):
//  - "I got stuck behind a funeral procession, and it felt rude to
//    overtake the dead."  <-- CHOSEN. The laugh is a genuine surprise
//    with a sharp turn of phrase ("overtake the dead"), and it holds up
//    at second glance: passing a funeral procession really is frowned
//    upon, so a real person could say this walking in late.
//  - "The train left on time, which nobody warned me it could do."
//    Sharp and fast, but the laugh is a wry smile, not a real laugh.
//  - "My toddler hid my shoes in the oven, and I only found them at
//    preheat." Believable and funny, but familiar parent-joke territory.
//  - "A goose stole my left shoe and I spent twenty minutes negotiating
//    its return." Funny image, weak believability.
//  - "My dog ate my car keys, and honestly I respect the commitment."
//    Good twist on a stock line, but the laugh is smaller.
//  - "I followed the detour signs in a circle for twenty minutes
//    before admitting they'd won." Relatable, gentle laugh only.
//  - "Traffic was fine — the man ahead of me was doing his makeup at
//    forty miles an hour." Specific, but the setup eats the punchline.
//  - "I was on time, but my car joined a parade and I didn't have the
//    heart to leave." Charming, but the parade premise strains belief.
//  - "The coffee shop spelled my name so wrong I had to stay and
//    defend my identity." Funny, but it is about the coffee, not the lateness.
//  - "I got locked out of my own house by my own cat." Short and
//    funny, but more cute than laugh-out-loud.
//  - "My phone died, my watch died, and the sun was in the wrong
//    place, so I guessed." Escalation is fun, but it rambles.
//  - "I tried a shortcut and ended up in a different postcode."
//    Clean, but flat — no surprise, no turn of phrase.
//  - "I was ready at eight, then the elevator held me hostage between
//    floors." Solid, but "held hostage" is a well-worn exaggeration.
//  - "A pigeon flew into my car and refused to leave, so I drove it
//    around like a taxi." Funny image, too absurd to say with a straight face.
//  - "I stopped to help a man carry a piano up three flights of
//    stairs." Believable and kind, but barely a joke.
const LINE =
  "I got stuck behind a funeral procession, and it felt rude to overtake the dead.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
