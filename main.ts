import { chmodSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";

const LINE =
  "Monday, reviewed: the 8 a.m. standup lasted 52 minutes, the Wi-Fi died twice, and my lunch broke up with me in the office fridge.";

const OUT_PATH = "/output/entry.txt";
const MAX_CHARS = 200;

function fail(message: string): never {
  console.error(`entry gate failed: ${message}`);
  process.exit(1);
}

if (LINE.length === 0) fail("line is empty");
if (LINE.length >= MAX_CHARS) fail(`line is ${LINE.length} chars, limit is under ${MAX_CHARS}`);
if (LINE.includes("\n")) fail("line must be a single line");
if (LINE.trim() !== LINE) fail("line has leading or trailing whitespace");
if (!LINE.endsWith(".")) fail("line must end with a full stop");
if (!/\d/.test(LINE)) fail("line must carry at least one concrete number");
if (!/monday/i.test(LINE)) fail("line must name the day being reviewed");
const withoutAbbreviations = LINE.replace(/\b[ap]\.m\./gi, "");
if (withoutAbbreviations.split(/[.!?]/).filter(Boolean).length !== 1) fail("line must be exactly one sentence");

mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, LINE + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(OUT_PATH, 0o644);

const back = readFileSync(OUT_PATH, "utf8");
if (back !== LINE + "\n") fail("read-back content does not match the intended line");
const mode = statSync(OUT_PATH).mode & 0o777;
if (mode !== 0o644) fail(`output mode is ${mode.toString(8)}, expected 644`);

console.log(`wrote ${LINE.length}-char line to ${OUT_PATH} (mode 644, read-back verified)`);
