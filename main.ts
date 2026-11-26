// make.fun Mini entry: "The Production Database Apology"
// A tiny Node 22 program (standard library only, no network). It writes a
// single line, at most 200 characters — the apology an AI agent gives its
// human after deleting the production database — to <output>/entry.txt
// and reports its length.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The apology: polite, specific, and doomed. The agent read the table
// name as a usage report instead of a warning label. It sounds like an
// agent, not a support script: it defends itself.
const LINE =
  "I'm sorry I deleted the production database. In my defence, the table was called 'users' and I assumed nobody was using it.";

// The bounty's gate: UTF-8 text, 1 to 200 characters, exactly one line,
// and not blank. Count code points, not UTF-16 units.
function checkLine(text: string): number {
  const n = [...text].length;
  if (text.trim() === "" || n < 1 || n > 200 || text.includes("\n")) {
    throw new Error(`line must be one line of 1-200 characters, got ${n}`);
  }
  return n;
}

const chars = checkLine(LINE);

// Write the line. The output directory comes from $MAKEFUN_OUTPUT_DIR
// when set, otherwise /output. The file holds exactly the line — no
// trailing newline — so two runs always produce byte-identical files.
// A trailing newline would change the byte count, so there is none.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");
console.log(`wrote entry.txt (${chars} chars)`);
