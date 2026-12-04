// Writes ../data.js from the untouched original in ../source/.
// It copies the inline `const DATA = [...]` line byte for byte, so the 80 links stay exactly as Emil and Malte made them.
// Run: node scripts/extract_data.js   (from the 07-neurips-topics folder)
const fs = require("fs");
const path = require("path");

const dir = path.join(__dirname, "..");
const src = fs.readFileSync(path.join(dir, "source", "viz_topic_sankey.html"), "utf8");
const lines = src.split("\n").filter(l => /^\s*const DATA = \[/.test(l));
if (lines.length !== 1) throw new Error("expected one DATA line, found " + lines.length);
const line = lines[0].trim();

// sanity: parse it and check the shape the chart reads
const rows = JSON.parse(line.replace(/^const DATA = /, "").replace(/;$/, ""));
const keys = new Set(rows.flatMap(r => Object.keys(r)));
console.log("rows", rows.length, "keys", [...keys].join(","));

const header = "// NeurIPS topics by region, by Emil Rugenstein and Malte. Copied byte for byte from\n" +
  "// source/viz_topic_sankey.html by scripts/extract_data.js. Rows: {from, to, color, value, growth}.\n";
fs.writeFileSync(path.join(dir, "data.js"), header + line + "\n");
console.log("wrote data.js", Buffer.byteLength(header + line + "\n"), "bytes");
