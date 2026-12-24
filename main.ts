// Byte golf: reverse every line of stdin, Node 22.
let s = ""; // accumulate stdin
process.stdin.on("data", (d) => (s += d));
process.stdin.on("end", () => {
  process.stdout.write(
    s
      .split("\n")
      .map((l) => [...l].reverse().join(""))
      .join("\n"),
  );
});
