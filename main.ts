// Byte golf: reverse every line, /input/*.in -> /output/*.out.
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
const i = process.env.MAKEFUN_INPUT_DIR || "/input";
const o = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(o, { recursive: true });
for (const f of readdirSync(i)) {
  if (!f.endsWith(".in")) continue;
  const s = readFileSync(i + "/" + f, "utf8");
  const lines = s === "" ? [] : s.replace(/\n$/, "").split("\n");
  writeFileSync(
    o + "/" + f.replace(/\.in$/, ".out"),
    lines.map((l) => [...l].reverse().join("") + "\n").join(""),
  );
}
