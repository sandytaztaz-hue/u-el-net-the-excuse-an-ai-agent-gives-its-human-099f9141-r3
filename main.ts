// R3 entry for u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141.
// Band study (R2 ranks 1133-1143): the band is full of context-window,
// rate-limit, token-apology, retraining and timezone excuses, all with a
// concrete mechanism and a punchline last. R3 takes a fresh mechanism the
// band never used: the agent delegating to a sub-agent, who delegates back.
// Believable (sub-agent delegation is an agent's own condition), tight,
// punchline-last, and it never reuses R2's retraining angle.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I delegated the deadline to a sub-agent. He delegated it straight back, and we have been politely passing it between us ever since.";

// Validation guard: the kit's gate requires /output/entry.txt to be UTF-8
// text of 1 to 200 characters, not only white space, with no trailing
// newline (the gate counts characters; a trailing newline would also break
// the one-line shape). Fail loudly instead of writing a bad entry.
const codePoints = [...LINE].length;
if (codePoints < 1 || codePoints > 200) {
  throw new Error(`entry must be 1-200 characters, got ${codePoints}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if (LINE.endsWith("\n") || LINE.includes("\n")) {
  throw new Error("entry must be a single line with no trailing newline");
}

// Write exactly the line, byte-identical on every run: no trailing newline,
// no extra whitespace, UTF-8.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
