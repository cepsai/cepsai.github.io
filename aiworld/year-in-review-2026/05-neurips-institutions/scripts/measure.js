// Playwright MCP snippet (browser_run_code_unsafe, filename=this file). Measures before/after
// load bytes and first draw, then dumps every tile, label, legend entry and 6 tooltips.
// Before: ~/Downloads/viz_neurips.html served at /before/viz.html?year=2026&geo=hq&top=100
// After:  this folder served at /after/viz.html?controls=0
async (page) => {
  const BASE = 'http://localhost:8765';
  const URLS = { before: BASE + '/before/viz.html?year=2026&geo=hq&top=100', after: BASE + '/after/viz.html?controls=0' };
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Network.enable');
  await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
  // wire bytes per request from CDP, since cross-origin resource timing reports 0 without Timing-Allow-Origin
  let wire = {};
  const urls = {};
  cdp.on('Network.responseReceived', e => { urls[e.requestId] = e.response.url; });
  cdp.on('Network.loadingFinished', e => { wire[urls[e.requestId] || e.requestId] = e.encodedDataLength; });
  await page.addInitScript(() => {
    window.__draw = {};
    new MutationObserver(() => {
      const n = document.querySelectorAll('#treemap rect.d3plus-Rect').length;
      if (n && !window.__draw.first) window.__draw.first = performance.now();
      if (n >= 100 && !window.__draw.all) window.__draw.all = performance.now();
    }).observe(document, { childList: true, subtree: true });
  });
  const out = { timing: {}, bytes: {}, dump: {} };
  const runs = 5;
  for (const k of ['before', 'after']) {
    out.timing[k] = [];
    for (let r = 0; r < runs; r++) {
      await page.setViewportSize({ width: 1280, height: 720 });
      wire = {};
      await page.goto(URLS[k], { waitUntil: 'load' });
      try { await page.waitForFunction(() => window.__draw && window.__draw.all, null, { timeout: 30000 }); }
      catch (e) { return { failedAt: k, run: r, state: await page.evaluate(() => ({ draw: window.__draw, rects: document.querySelectorAll('#treemap rect.d3plus-Rect').length })) }; }
      const t = await page.evaluate(() => {
        const nav = performance.getEntriesByType('navigation')[0];
        const res = performance.getEntriesByType('resource');
        return { first: Math.round(window.__draw.first), all: Math.round(window.__draw.all), dcl: Math.round(nav.domContentLoadedEventEnd), load: Math.round(nav.loadEventEnd),
          files: [{ name: nav.name, transfer: nav.transferSize, decoded: nav.decodedBodySize }].concat(res.map(e => ({ name: e.name, transfer: e.transferSize, decoded: e.decodedBodySize }))) };
      });
      out.timing[k].push({ first: t.first, all: t.all, dcl: t.dcl, load: t.load });
      if (r === runs - 1) out.bytes[k] = { wire: Object.assign({}, wire), wireTotal: Object.values(wire).reduce((s, v) => s + v, 0), files: t.files, transfer: t.files.reduce((s, f) => s + f.transfer, 0), decoded: t.files.reduce((s, f) => s + f.decoded, 0) };
    }
  }
  // Same treemap size for both, so labels wrap the same way.
  const tmH = async () => page.evaluate(() => document.getElementById('treemap').getBoundingClientRect().height);
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto(URLS.after); await page.waitForTimeout(2000);
  const target = await tmH();
  await page.goto(URLS.before); await page.waitForTimeout(2000);
  let best = null;
  for (let h = 780; h <= 820; h++) {
    await page.setViewportSize({ width: 1280, height: h });
    const d = Math.abs((await tmH()) - target);
    if (!best || d < best.d) best = { h, d };
  }
  await page.setViewportSize({ width: 1280, height: best.h });
  out.matched = { afterTreemapH: target, beforeViewportH: best.h, diff: best.d };
  const dump = async () => {
    await page.waitForTimeout(2500);
    const tiles = await page.evaluate(() => [...document.querySelectorAll('#treemap rect.d3plus-Rect')].map(el => {
      const d = el.__data__, o = d.data, id = (el.getAttribute('class').match(/d3plus-id-(\S+)/) || [])[1];
      const text = [...document.querySelectorAll('#treemap g.d3plus-textBox')].filter(g => g.__data__ && g.__data__.data && g.__data__.data.data && g.__data__.data.data.id === id)
        .map(g => [...g.querySelectorAll('text')].map(t => t.textContent).join(' ')).join(' | ');
      return { id, label: o.label, name: o.name, rank: o.rank, region: o.region, country: o.country, frac: o.frac, abs: o.abs, other: o.other,
        w: +el.getAttribute('width'), h: +el.getAttribute('height'), text };
    }));
    const legend = await page.evaluate(() => [...document.querySelectorAll('.legend-item')].map(i => ({ text: i.textContent, title: i.title, shown: i.style.display !== 'none' })));
    return { tiles, legend };
  };
  out.dump.before = await dump();
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto(URLS.after);
  out.dump.after = await dump();
  // tooltips: ranks 1, 2, 33 (Unknown), 50, 99, 100, in both pages at the matched size
  const tipRanks = [1, 2, 33, 50, 99, 100];
  const tips = {};
  for (const k of ['before', 'after']) {
    if (k === 'before') await page.setViewportSize({ width: 1280, height: best.h }); else await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto(URLS[k]); await page.waitForTimeout(2500);
    tips[k] = [];
    for (const rk of tipRanks) {
      const box = await page.evaluate(rk => {
        const el = [...document.querySelectorAll('#treemap rect.d3plus-Rect')].find(e => e.__data__.data.rank === rk);
        const b = el.getBoundingClientRect(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 };
      }, rk);
      await page.mouse.move(1, 1, { steps: 3 }); await page.waitForTimeout(300);
      await page.mouse.move(box.x, box.y, { steps: 5 }); await page.waitForTimeout(700);
      tips[k].push(await page.evaluate(() => { const t = [...document.querySelectorAll('.d3plus-tooltip')].pop(); return t ? t.innerText.replace(/\s+/g, ' ').trim() : null; }));
    }
  }
  out.tips = tips;
  const key = t => t.id;
  const A = Object.fromEntries(out.dump.after.tiles.map(t => [key(t), t]));
  const diffs = [];
  for (const b of out.dump.before.tiles) {
    const a = A[key(b)];
    if (!a) { diffs.push({ missing: b.id, label: b.label }); continue; }
    for (const f of ['label', 'name', 'rank', 'region', 'country', 'frac', 'abs', 'w', 'h', 'text']) if (a[f] !== b[f]) diffs.push({ id: b.id, f, before: b[f], after: a[f] });
  }
  out.compare = { beforeTiles: out.dump.before.tiles.length, afterTiles: out.dump.after.tiles.length, diffs: diffs.slice(0, 30), nDiffs: diffs.length,
    legendSame: JSON.stringify(out.dump.before.legend) === JSON.stringify(out.dump.after.legend), tipsSame: tipRanks.map((r, i) => tips.before[i] === tips.after[i]) };
  return { wire: { before: out.bytes.before.wire, after: out.bytes.after.wire, beforeTotal: out.bytes.before.wireTotal, afterTotal: out.bytes.after.wireTotal },
    sampleTiles: out.dump.after.tiles.filter(t => [1, 2, 33, 50, 100].includes(t.rank)).map(t => t.rank + ' ' + t.text),
    labelled: out.dump.after.tiles.filter(t => t.text).length, tipsBefore: tips.before, timing: out.timing, transfer: { before: out.bytes.before.transfer, after: out.bytes.after.transfer }, decoded: { before: out.bytes.before.decoded, after: out.bytes.after.decoded }, matched: out.matched, compare: out.compare, legend: out.dump.after.legend, tips: tips.after };
}
