// One Line, Real Pain: Deploying on a Friday.
// Gate: /output/entry.txt, UTF-8, 1-140 characters.
// Judge: funniest one-liner about deploying code on a Friday, humor
// first, then originality. The obvious lines (weekend ruined, see you
// Monday, living dangerously) will be submitted by everyone; duplicate
// or generic text is an eligibility and ranking risk.
//
// Candidates weighed:
//  A. "Deploying on a Friday is just scheduling a team-building
//     exercise for 2 a.m. on Saturday."
//     DECENT: specific and true, but "team-building exercise" is a
//     well-worn corporate-joke frame.
//  B. "I deploy on Fridays because the pager deserves a social life
//     too."
//     REJECTED: cute, but the pager-as-person beat is familiar and
//     the pain lands on nobody in particular.
//  C. Draft winner: frame the inevitable outage as something the
//     deployer generously gave the weekend to. Deadpan, first person,
//     and the self-help phrasing is the twist nobody else will use.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision (draft -> final):
//  - "so the outage would have" -> "to give the outage": shorter,
//    and the giving framing makes the deployer sound deliberately
//    generous, which is funnier than merely permissive.
//  - Added "really" before "find itself": one word of sincere
//    self-help encouragement aimed at an outage. It stretches the
//    deadpan and gives the line its quotable rhythm, well inside
//    the 140 gate.
const line =
  "I deployed on Friday to give the outage the whole weekend to really find itself.";

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
