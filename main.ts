// One-Shot TypeScript Prompt Formula — make.fun bounty entry.
// Writes a reusable prompt formula a developer pastes to an AI coding
// agent to ship a clean, zero-bug TypeScript app in one shot.
// Node 22, no dependencies, no network, deterministic.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "You are a senior TypeScript engineer building [APP] ([STACK], features: [FEATURES]) in one pass. Rules: strict mode on; no `any`, no `as` casts, no @ts-ignore/@ts-expect-error; every function fully typed; every error handled explicitly — Result or a named thrown error, never a silent catch. Write a failing test for each public function before its code. Then run `npm run build`, `npm run lint`, `npm test` until all three pass with zero warnings and paste their outputs as proof. If a gate fails, fix the code — never weaken the gate. Ship only when all three are green.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

function verify(): void {
  if (!existsSync(OUT_FILE)) {
    console.log("FAIL: /output/entry.txt does not exist");
    process.exitCode = 1;
    return;
  }
  const text = readFileSync(OUT_FILE, "utf8");
  const chars = [...text].length;
  const problems: string[] = [];
  if (chars < 1 || chars > 1000) problems.push(`char count ${chars} outside 1-1000`);
  if (text.trim().length === 0) problems.push("only white space");
  if (!text.includes("[APP]") || !text.includes("[STACK]")) {
    problems.push("missing reusability placeholders [APP]/[STACK]");
  }
  if (problems.length > 0) {
    console.log(`FAIL: ${problems.join("; ")} (${chars} chars)`);
    process.exitCode = 1;
  } else {
    console.log(`PASS: ${chars} chars, UTF-8, gate 1-1000`);
  }
}

function main(): void {
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, LINE, "utf8");
  console.log(`Wrote ${OUT_FILE} (${[...LINE].length} chars)`);
}

if (process.argv.includes("--verify")) {
  verify();
} else {
  main();
}
