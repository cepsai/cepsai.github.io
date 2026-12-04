// Proves the trimmed data gives the same chart as the original.
// Runs the original pipeline (all 355 DATA rows, denominator summed in the page) and the new one
// (data.js, 168 rows plus KNOWN) and compares every share bit for bit, then every string the
// chart can show: end labels, axis ticks, bar labels and the tooltip for each year.
// Run: node scripts/verify.js   (from the 06-neurips-countries folder)
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const root = path.join(__dirname, "..");
const d3 = require(path.join(root, "d3.v7.min.js"));

const html = fs.readFileSync(path.join(root, "source", "viz_country_trend_europe.html"), "utf8");
const grab = name => JSON.parse(html.match(new RegExp("^const " + name + " = (.*?);?\\s*(//.*)?$", "m"))[1].replace(/;\s*$/, ""));
const ORIG_DATA = grab("DATA"), PAPERS = grab("PAPERS");
const ctx = {}; vm.runInNewContext(fs.readFileSync(path.join(root, "data.js"), "utf8") + ";this.KNOWN=KNOWN;this.DATA=DATA;", ctx);

const EU27 = "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE".split(" ");
const EUROPE = EU27.concat("IS LI NO CH GB".split(" "));
const SERIES = { US: { label: "United States", short: "US", codes: ["US"] },
  China: { label: "China", short: "China", codes: ["CN", "HK", "MO"] },
  Europe: { label: "Europe", short: "Europe", codes: EUROPE } };
const YEARS = Object.keys(PAPERS).map(Number).sort(d3.ascending);
const parseNum = v => { const n = +String(v).replace(/,/g, ""); return Number.isFinite(n) ? n : 0; };
const fmtShare = d3.format(".1%"), fmtAxisShare = d3.format(".0%"), fmtInt = d3.format(",");

function build(DATA, knownByYear) {
  const series = ["US", "China", "Europe"].map(key => {
    const codes = new Set(SERIES[key].codes);
    const papers = d3.rollup(DATA.filter(d => codes.has(d.code)), v => d3.sum(v, d => parseNum(d.papers)), d => +d.year);
    return { key, ...SERIES[key], papers: YEARS.map(y => papers.get(y) || 0),
             values: YEARS.map(year => ({ year, share: (papers.get(year) || 0) / knownByYear.get(year) })) };
  });
  const yMax = Math.ceil((d3.max(series, s => d3.max(s.values, v => v.share)) + 0.02) / 0.1) * 0.1;
  const nSteps = Math.round(yMax / 0.1);
  const pow = r => Math.pow(10, Math.floor(Math.log10(r)));
  const raw = d3.max(YEARS, yr => PAPERS[yr]) / nSteps;
  const y2Step = [1, 2, 2.5, 5, 10].find(m => m * pow(raw) >= raw) * pow(raw);
  const strings = {
    endLabels: series.map(s => [s.label, s.short].map(l => l + " " + fmtShare(s.values[s.values.length - 1].share))),
    yTicks: d3.range(0, nSteps + 1).map(i => fmtAxisShare(i * 0.1)),
    y2Ticks: d3.range(0, nSteps + 1).map(i => fmtInt(i * y2Step)),
    barLabels: YEARS.map(yr => fmtInt(PAPERS[yr])),
    tooltips: YEARS.map(yr => `<div class="tt-title">NeurIPS ${yr}</div><div>${fmtInt(PAPERS[yr])} accepted papers</div>` +
      series.slice().sort((a, b) => d3.descending(a.values[YEARS.indexOf(yr)].share, b.values[YEARS.indexOf(yr)].share))
        .map(s => `<div class="tt-row" style="color:${s.key}"><span>${s.label}</span><span>${fmtShare(s.values[YEARS.indexOf(yr)].share)}</span></div>`).join("")),
  };
  return { series, strings, yMax, nSteps, y2Step };
}

const before = build(ORIG_DATA, d3.rollup(ORIG_DATA, v => d3.sum(v, d => parseNum(d.papers)), d => +d.year));
const after = build(ctx.DATA, new Map(YEARS.map(y => [y, ctx.KNOWN[y]])));

let fails = 0;
before.series.forEach((s, i) => s.values.forEach((v, j) => {
  if (v.share !== after.series[i].values[j].share) { fails++; console.log("SHARE DIFF", s.key, v.year, v.share, after.series[i].values[j].share); }
}));
const sb = JSON.stringify(before.strings), sa = JSON.stringify(after.strings);
if (sb !== sa) { fails++; console.log("STRING DIFF"); }
if (before.yMax !== after.yMax || before.y2Step !== after.y2Step) { fails++; console.log("AXIS DIFF"); }

console.log("year  " + YEARS.join("        "));
before.series.forEach(s => {
  console.log(s.key.padEnd(7), "papers", s.papers.map(p => p.toFixed(3)).join(" "));
  console.log(s.key.padEnd(7), "share ", s.values.map(v => v.share.toFixed(6)).join(" "), "|", s.values.map(v => fmtShare(v.share)).join(" "));
});
console.log("known  ", YEARS.map(y => ctx.KNOWN[y].toFixed(3)).join(" "));
console.log("PAPERS ", YEARS.map(y => PAPERS[y]).join(" "));
console.log("axis yMax", before.yMax, "y2Step", before.y2Step, "y2Ticks", before.strings.y2Ticks.join(" "));
console.log("end labels", before.strings.endLabels.map(e => e[0]).join(" / "));
console.log(fails === 0 ? "PASS: 18 shares bit-identical, all strings identical" : "FAIL " + fails);
