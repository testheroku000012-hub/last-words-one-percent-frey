import { mkdirSync, writeFileSync } from "node:fs";

// Last Words at One Percent — the last words of a phone battery at 1%.
// The battery forgives the charger but not the owner: petty, specific
// about the cord, and short enough to say before the screen goes black.
//
// The bounty gate: /output/entry.txt must be UTF-8 text of 1-200
// characters, a single line, and not only whitespace.
// The twist is the split verdict: the charger — the thing that kept it
// alive — is forgiven, while the owner who drained it is not. That
// petty grudge is what makes the line quotable instead of a generic
// "goodbye cruel world" farewell.
const MAX_LINE_CHARS = 200;

const line = `Tell the charger I forgive it. Tell the owner I don't.`;

if (line.length < 1 || line.length > MAX_LINE_CHARS) {
  throw new Error(`Line must be 1-200 characters, got ${line.length}`);
}
if (/\n|\r/.test(line) || line.trim().length === 0) {
  throw new Error("Line must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`Wrote /output/entry.txt (${line.length} characters)`);
