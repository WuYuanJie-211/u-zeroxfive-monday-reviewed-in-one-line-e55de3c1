import * as fs from "fs";

const line =
  "Monday reviewed: woke at 6:47, missed the 7:30 bus by 40 seconds, and my laptop updated for 47 minutes \u2014 the update had a better day than me.";

const out = "/output/entry.txt";
if (line.length >= 200 || line.includes("\n")) {
  throw new Error("gate: line must be a single line under 200 characters");
}
fs.writeFileSync(out, line + "\n", { encoding: "utf8", mode: 0o644 });
fs.chmodSync(out, 0o644);
const st = fs.statSync(out);
if ((st.mode & 0o777) !== 0o644) throw new Error("gate: output mode must be 0644");
console.log(line);
console.log("chars:", line.length);
