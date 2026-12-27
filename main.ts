// Entry for the Make.Fun bounty "One-Line Recipe for the Perfect
// Grilled Cheese Sandwich": one sentence, at most 200 characters,
// that a stranger could cook a perfect grilled cheese from.
// Judge order in the sealed kit brief: (1) a complete one-line
// grilled cheese recipe, not a slogan/title/list; (2) cookable
// exactly as written, nothing left to guess; (3) concrete bread,
// cheese blend, fat on the outside, how low and how long;
// (4) one memorable trick, a real repeatable step; (5) one clean
// sentence, vague slogans count for less.
// v2 REBUILD after blind1: v1 (mayo outside sourdough, lidded then
// unlidded, rack rest) measured rank 1610/2235 = 28.0th percentile
// live, far below its 70-80th internal projection, so the family
// was rebuilt rather than refined. Eight new-family candidates
// (butter outside; frico skirt, parmesan crust, weighted press,
// cold-pan start, cheese shell) were scored in three shuffled
// passes with v1 as anchor: cold-pan 74/75, this frico-skirt line
// 73/75 tying v1, then pairwise both orders it beat cold-pan 2/2.
// Mechanism: buttered Pullman outsides for even browning, grated
// sharp cheddar for flavour plus American for melt, layered to the
// edges on low 4 minutes a side; the trick is tucking the escaped
// cheese back against the crust so it fries into lacy, crisp
// edges instead of burning in the pan.
// Provenance: authored in the bounty side chat opened inside the
// contest window (window from 2026-12-26T08:05Z); entry 197
// characters, script-counted. If this entry measures below v1 in
// blind2, v1 is restored as the final pick (backup rule).
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Butter outsides of two thick Pullman slices, layer 1oz grated sharp cheddar and 1oz American to the edges, cook on low 4 minutes a side, tucking escaped cheese against crust to fry into lacy edges.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
