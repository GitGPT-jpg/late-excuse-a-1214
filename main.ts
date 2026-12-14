import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const opener = "Sorry I'm late: the elevator stopped at every floor so my building's gossip could catch up,";
const punch = "and by the third floor I'd learned three things about myself I hadn't done yet.";

function validate(line: string): string {
  if (line !== line.trim()) throw new Error("no stray whitespace");
  if (line.includes("\n")) throw new Error("must be one line");
  if (line.length < 1 || line.length > 200) throw new Error("length out of range");
  return line;
}

const line = validate(`${opener} ${punch}`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
