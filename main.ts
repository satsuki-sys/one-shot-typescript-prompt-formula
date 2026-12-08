import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-Shot TypeScript Prompt Formula: paste this to an AI coding agent to
// ship a clean, zero-bug TypeScript app in a single pass. Fill in [APP],
// [FEATURE] and [STACK]; everything else is fixed.
const FORMULA = `You are a senior TypeScript engineer. Build [APP]: [FEATURE] on [STACK] (TypeScript strict, Node 22). One pass, zero bugs. Constraints: strict mode on; no any, no @ts-ignore, no non-null assertion as a shortcut — model every value with exact types, unions, and exhaustive checks. Every failure path returns a typed Result or throws a named error; never swallow errors or log-and-continue. Validate all inputs at the boundary. Write a test for every branch and edge case. Gate (non-negotiable): npm run build && npm run lint && npm test must all pass with zero warnings — a failing gate means fix the code, never relax the gate. Verify before shipping: run the app end to end on the happy path and one failure path, then show the passing build, lint, and test output plus a short list of everything you checked. Ship only when the gate is green and the proof is shown. Variants: tiny app — tests may live in one file; library — add a doc comment per public export.`;

// The gate only accepts 1–1000 characters: fail loudly instead of writing
// an entry that can never be judged.
if (FORMULA.length < 1 || FORMULA.length > 1000) {
  throw new Error(`Formula must be 1-1000 characters, got ${FORMULA.length}`);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORMULA, "utf8");
console.log(`Wrote ${FORMULA.length} characters to /output/entry.txt`);
