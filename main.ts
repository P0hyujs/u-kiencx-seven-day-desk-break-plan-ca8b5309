// Seven-Day Desk-Break Plan
// One routine a day, 5 minutes or less, no equipment.
// Writes the plan to $MAKEFUN_OUTPUT_DIR/entry.txt (gate: 1-1000 UTF-8 chars).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "7-DAY DESK-BREAK PLAN (5 min or less a day, no equipment)\n" +
  "Day 1, 10:00 - Neck & shoulders: chin tucks x10 (hold 3s), shoulder rolls x10 each way, ear-to-shoulder tilt, hold 15s each side.\n" +
  "Day 2, 11:30 - Eyes: 20-20-20 - every 20 min, look 20 ft away for 20s; slow blinks x10; eye circles x5 each way.\n" +
  "Day 3, 14:00 - Posture: sit tall, squeeze shoulder blades, hold 5s, x8; seated twist, hold 20s each side; chin tucks x10.\n" +
  "Day 4, 09:30 - Breathing reset: box breathing - in 4s, hold 4s, out 4s, hold 4s, x4 rounds; drop shoulders, unclench jaw.\n" +
  "Day 5, 15:30 - Wrists & hands: wrist circles x10 each way; prayer stretch, hold 15s; finger spreads x10; fist open-close x10.\n" +
  "Day 6, 13:00 - Back & hips: seated cat-cow x8, slow; hip march x10 each side; standing side stretch, hold 15s each side.\n" +
  "Day 7, 16:00 - Full reset: 2-min walk + water; neck rolls x5 each way; 5 slow deep breaths; shoulder shrugs x10.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");

// Read-back gate verification: exact text, length, and 7-day coverage.
const back = readFileSync(`${outDir}/entry.txt`, "utf8");
const days = ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5", "Day 6", "Day 7"];
const missing = days.filter((d) => !back.includes(d));
if (back !== ENTRY) throw new Error("read-back mismatch");
if (back.length < 1 || back.length > 1000) throw new Error(`gate length ${back.length}`);
if (back.trim().length === 0) throw new Error("entry is only whitespace");
if (missing.length > 0) throw new Error(`missing days: ${missing.join(", ")}`);
console.log(`desk-break: verified entry.txt (${back.length} chars, 7 days, in gate)`);
