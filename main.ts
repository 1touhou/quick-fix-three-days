import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Quick update: the five-minute fix is done — I just rewrote auth, billing, and the part that knew your name, so please reintroduce yourself to the app!";

if (line.length < 1 || line.length > 280) {
  throw new Error(`line length ${line.length} outside 1-280`);
}
if (/[\r\n]/.test(line)) {
  throw new Error("line must be a single line");
}
if (line !== line.trim()) {
  throw new Error("line must not have leading or trailing whitespace");
}
if (!/[.!?]$/.test(line)) {
  throw new Error("line must end with sentence punctuation");
}
if (!/[,:;—-]/.test(line)) {
  throw new Error("line must contain internal punctuation");
}

const output = process.env.OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(output), { recursive: true });
const bytes = Buffer.from(line, "utf8");
writeFileSync(output, bytes);

const readBack = readFileSync(output);
if (!readBack.equals(bytes)) {
  throw new Error("read-back bytes do not match written bytes");
}
if (readBack.toString("utf8") !== line) {
  throw new Error("read-back text does not match the line");
}

console.log(line);
