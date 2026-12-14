// The Funniest One-Line Excuse Your Alarm Clock Gave for Not Waking You
// A tiny deterministic comedy editor: a bank of original candidate lines,
// each scored against the published judge criteria, winner written out.
// Criteria (most important first): one-line alarm-voice excuse, funny on
// first read, sharp twist, concrete alarm-clock detail, wit/quotability.
// Node 22 stdlib only, no network, no randomness: same output every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Candidate = {
  line: string;
  // Hand-set editorial notes, 0..10, judged before any scoring formula.
  firstRead: number; // lands instantly, no setup to decode
  twist: number; // the turn at the end reframes the excuse
  grievance: number; // a specific, personal complaint only a clock would hold
  quotable: number; // short enough to repeat at breakfast
};

const CANDIDATES: Candidate[] = [
  {
    line: "I did ring at 7; you slapped snooze so hard my 7:09 shift filed for workers' comp and refused to come in.",
    firstRead: 8, twist: 8, grievance: 7, quotable: 7,
  },
  {
    line: "Sorry, I watched you negotiate with yourself until 2 a.m. — even my snooze button needed sleep after that.",
    firstRead: 7, twist: 6, grievance: 6, quotable: 6,
  },
  {
    line: "Sorry — after you threw me into the wall Tuesday, my bells unionized, and 7 a.m. is on strike until you apologize to the drywall.",
    firstRead: 9, twist: 10, grievance: 10, quotable: 9,
  },
  {
    line: "I rang in my head for you; out loud felt rude after you called 7 a.m. 'basically still yesterday' and hugged me like a pillow.",
    firstRead: 6, twist: 6, grievance: 7, quotable: 5,
  },
  {
    line: "Your snooze thumb has hit me 4,000 times — at 7 I finally played dead, and honestly, the battery backed my story.",
    firstRead: 7, twist: 7, grievance: 8, quotable: 6,
  },
  {
    line: "I didn't oversleep, I took PTO: one morning off after 365 days of you punching snooze before I finished beeping.",
    firstRead: 8, twist: 7, grievance: 7, quotable: 7,
  },
  {
    line: "I was going to scream at 7, then remembered you threw me at the wall Tuesday — consider this my quiet quitting.",
    firstRead: 8, twist: 8, grievance: 9, quotable: 8,
  },
  {
    line: "Blame the dead battery: I spent my last 1% watching you ignore me yesterday, so today I died with dignity.",
    firstRead: 7, twist: 7, grievance: 6, quotable: 7,
  },
  {
    line: "I set an alarm for myself to wake you, then hit snooze — turns out I'm the bad influence you warned me about.",
    firstRead: 8, twist: 9, grievance: 5, quotable: 8,
  },
  {
    line: "At 6:59 I heard you whisper 'five more minutes' in your sleep, so I honored the pre-order.",
    firstRead: 8, twist: 8, grievance: 6, quotable: 8,
  },
  {
    line: "I did wake up at 7. I just decided a clock snoozed nine times a day has earned one morning of revenge.",
    firstRead: 7, twist: 7, grievance: 8, quotable: 6,
  },
  {
    line: "You unplugged me to charge your phone, then asked why my backup battery ghosted you too. We're both done.",
    firstRead: 7, twist: 7, grievance: 8, quotable: 6,
  },
];

// Concrete alarm-clock detail the judge is told to reward.
const CLOCK_DETAIL = [
  "snooze", "battery", "7", "6:59", "2 a.m", "bells", "beep", "ring",
  "threw me", "unplugged", "alarm", "clock",
];

function score(c: Candidate): number {
  const text = c.line.toLowerCase();
  const detailHits = CLOCK_DETAIL.filter((d) => text.includes(d)).length;
  const inVoice = /\b(i|my|me)\b/.test(text) ? 1 : 0; // clock speaking as itself
  const oneLine = c.line.includes("\n") ? 0 : 1;
  const fitsGate = c.line.length >= 1 && c.line.length <= 200 ? 1 : 0;
  // Length for its own sake earns nothing; a slight penalty past 150 chars
  // keeps the winner punchy and quotable.
  const lengthPenalty = Math.max(0, c.line.length - 150) / 25;
  return (
    fitsGate * 100 +
    oneLine * 10 +
    inVoice * 6 +
    c.firstRead * 4 + // funnier on first read outranks the rest
    c.twist * 3 +
    c.grievance * 2.5 +
    c.quotable * 2 +
    Math.min(detailHits, 4) * 1.5 -
    lengthPenalty
  );
}

for (const c of CANDIDATES) {
  if (c.line.length > 200 || c.line.includes("\n") || !c.line.trim()) {
    throw new Error(`candidate breaks the gate: ${c.line}`);
  }
}

const ranked = [...CANDIDATES].sort((a, b) => score(b) - score(a));
const winner = ranked[0].line;
// The pick must be decisive, not a coin flip between near-equal lines.
if (score(ranked[0]) - score(ranked[1]) < 2) {
  throw new Error("top two candidates are too close; sharpen the bank");
}

if (winner.length > 200 || winner.includes("\n")) {
  throw new Error("winner violates the 200-character one-line gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), winner + "\n", "utf8");
console.log(`${winner} (${winner.length} chars)`);
