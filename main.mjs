import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync, chmodSync } from "node:fs";

function dedupe(text) {
  if (text === "") return "";
  const lines = text.split("\n");
  if (lines[lines.length - 1] === "") lines.pop();
  if (lines.length === 0) return "";
  const out = [stripCr(lines[0])];
  const seen = new Set();
  for (let i = 1; i < lines.length; i++) {
    let line = lines[i];
    if (line.charCodeAt(line.length - 1) === 13) line = line.slice(0, -1);
    const before = seen.size;
    seen.add(line);
    if (seen.size !== before) out.push(line);
  }
  return out.join("\n") + "\n";
}

function stripCr(line) {
  return line.endsWith("\r") ? line.slice(0, -1) : line;
}

function runFiles() {
  const names = readdirSync("/input").filter((n) => n.endsWith(".in")).sort();
  if (names.length === 0) return false;
  mkdirSync("/output", { recursive: true });
  for (const name of names) {
    const result = dedupe(readFileSync("/input/" + name, "utf8"));
    const path = "/output/" + name.slice(0, -3) + ".out";
    writeFileSync(path, result);
    chmodSync(path, 0o644);
  }
  return true;
}

if (!(existsSync("/input") && runFiles())) {
  process.stdout.write(dedupe(readFileSync(0, "utf8")));
}
