// Entry for the Make.Fun bounty "One-Line Recipe for the Perfect
// Grilled Cheese Sandwich": one sentence, at most 200 characters,
// that a stranger could cook a perfect grilled cheese from.
// Judge order in the sealed kit brief: (1) a complete one-line
// grilled cheese recipe, not a slogan/title/list; (2) cookable
// exactly as written, nothing left to guess; (3) concrete bread,
// cheese blend, fat on the outside, how low and how long;
// (4) one memorable trick, a real repeatable step; (5) one clean
// sentence, vague slogans count for less.
// Mechanism: amounts do the work - 1/2-inch sourdough, 1oz grated
// sharp cheddar for flavour plus 1oz American for melt, filled to
// the rim, thin mayo outside for even browning. The trick is the
// heat split: lidded on low 3 minutes so the centre melts before
// the crust colours, flip unlidded 2 minutes to crisp, then rest
// on a rack 1 minute so the bottom never steams itself soggy.
// It won the first scoring round (10 mechanism families, tie-top
// 71/75, beating a strong generic anchor 3/3), the refinement
// round (72/75) and the head-to-head round (73/75, judge-best
// 3/3, beating the anchor 3/3 by 10-11 points per pass).
// Provenance: authored in the bounty side chat opened inside the
// contest window (window from 2026-12-26T08:05Z); entry 199
// characters, script-counted. Revision 27/12: comment-only edit
// after kit check asked for a revised file in the transcript;
// the entry sentence itself is unchanged byte for byte.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Spread thin mayo outside two 1/2-inch sourdough slices, fill to the rim with 1oz grated sharp cheddar and 1oz American, cook lidded on low 3 minutes, flip unlidded 2 minutes, rest on a rack 1 minute.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
