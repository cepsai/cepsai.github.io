// Playwright MCP snippet: hover 8 tiles in the original and the copy, return both tooltip texts.
// The original runs at 1280x810, where its treemap is the same size as the copy's at 1280x720.
async (page) => {
  const BASE = 'http://localhost:8765';
  const pages = { before: [BASE + '/before/viz.html?year=2026&geo=hq&top=100', 810], after: [BASE + '/after/viz.html?controls=0', 720] };
  const ranks = [1, 2, 10, 22, 33, 50, 99, 100];
  const out = {};
  for (const k of ['before', 'after']) {
    await page.setViewportSize({ width: 1280, height: pages[k][1] });
    await page.goto(pages[k][0]); await page.waitForTimeout(2500);
    out[k] = [];
    for (const rk of ranks) {
      const b = await page.evaluate(rk => { const r = [...document.querySelectorAll('#treemap rect.d3plus-Rect')].find(e => e.__data__.data.rank === rk).getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }, rk);
      await page.mouse.move(b.x - 3, b.y - 3, { steps: 4 });
      await page.mouse.move(b.x, b.y, { steps: 4 });
      await page.waitForTimeout(600);
      out[k].push(await page.evaluate(() => { const t = document.querySelector('.d3plus-tooltip'); return t ? t.innerText.replace(/\s+/g, ' ').trim() : null; }));
    }
  }
  return { same: out.before.map((t, i) => t !== null && t === out.after[i]), before: out.before, after: out.after };
}
