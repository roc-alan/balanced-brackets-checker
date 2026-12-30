import { readFileSync, readdirSync, writeFileSync } from "node:fs";

const name = readdirSync("/input")[0];
const bytes = readFileSync("/input/" + name);
const answers: string[] = [];
// A line holds at most 40,000 brackets, so a fixed stack of expected
// closing brackets is enough however deep the nesting goes.
const stack = new Int32Array(40000);
let depth = 0;
let balanced = true;

for (let index = 0; index < bytes.length; index++) {
  const byte = bytes[index];
  if (byte === 10) {
    answers.push(balanced && depth === 0 ? "true" : "false");
    depth = 0;
    balanced = true;
  } else if (byte === 40 || byte === 91 || byte === 123) {
    stack[depth++] = byte === 40 ? 41 : byte === 91 ? 93 : 125;
  } else if (byte === 41 || byte === 93 || byte === 125) {
    if (depth === 0 || stack[--depth] !== byte) {
      balanced = false;
    }
  }
}

writeFileSync(
  "/output/" + name.replace(/\.in$/, ".out"),
  answers.join("\n") + "\n",
);
